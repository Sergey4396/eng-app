"use client";

/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/refs -- движок раскраски работает с canvas, изображениями и ref-состоянием */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PaintPainting } from "@/lib/paintData";
import { PAINT_BG_OPTIONS, PAINT_SOLID_COLORS, PAINT_TILE_COLORS } from "@/lib/paintPalette";
import {
  paintClearWork,
  paintMarkCompleted,
  paintSetBg,
  paintSetFill,
  samePaintStyle,
  usePaintProgress,
  type PaintStyle,
} from "@/lib/paintStore";

const CW = 750;
const CH = 500;

const TILE_URLS: Record<string, string> = Object.fromEntries(PAINT_TILE_COLORS.map((t) => [t.name, t.url]));

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Не загрузилась картинка ${url}`));
    img.src = url;
  });
}

type PaletteTab = "colors" | "tiles" | "backs";

export default function PaintPlayer({
  painting,
  onBack,
}: {
  painting: PaintPainting;
  onBack: () => void;
}) {
  const progress = usePaintProgress();
  const progressRef = useRef(progress);
  progressRef.current = progress;

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesImgRef = useRef<HTMLImageElement>(null);
  const tmpCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const specialRef = useRef<{ w: number; h: number; data: Uint8ClampedArray } | null>(null);
  const layerImgsRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const tileImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const tilePromisesRef = useRef<Map<string, Promise<HTMLImageElement | null>>>(new Map());
  const lastPaintedRef = useRef(-1);
  const dragRef = useRef(false);

  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Компонент монтируется заново для каждой раскраски (key={painting.id}), поэтому
  // сохранённые заливки и фон можно взять из хранилища прямо в начальном состоянии.
  const [fills, setFills] = useState<Record<string, PaintStyle>>(() => ({
    ...(progress.works[painting.id]?.fills ?? {}),
  }));
  const [bg, setBg] = useState(() => progress.works[painting.id]?.bg ?? "");
  const fillsRef = useRef(fills);
  const bgRef = useRef(bg);
  const [tab, setTab] = useState<PaletteTab>("colors");
  const [selected, setSelected] = useState<PaintStyle>({ t: "solid", c: "#0000ff" });
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const [selectedTileUrl, setSelectedTileUrl] = useState("");
  const [showCongrats, setShowCongrats] = useState(false);
  const [downloading, setDownloading] = useState(false);

  /** Загрузить узор (картинку-плитку) один раз. */
  const ensureTile = useCallback((name: string): Promise<HTMLImageElement | null> => {
    const cached = tileImgsRef.current.get(name);
    if (cached) return Promise.resolve(cached);
    const existing = tilePromisesRef.current.get(name);
    if (existing) return existing;
    const url = TILE_URLS[name];
    if (!url) return Promise.resolve(null);
    const p = loadImage(url)
      .then((img) => {
        tileImgsRef.current.set(name, img);
        return img;
      })
      .catch(() => null);
    tilePromisesRef.current.set(name, p);
    return p;
  }, []);

  const getTmpCanvas = () => {
    if (!tmpCanvasRef.current) {
      const c = document.createElement("canvas");
      c.width = CW;
      c.height = CH;
      tmpCanvasRef.current = c;
    }
    return tmpCanvasRef.current;
  };

  const styleFor = (ctx: CanvasRenderingContext2D, style: PaintStyle): string | CanvasPattern => {
    if (style.t === "solid") return style.c;
    const img = tileImgsRef.current.get(style.n);
    if (!img) return "#0000ff";
    const pattern = ctx.createPattern(img, "repeat");
    if (pattern) {
      try {
        // Узорная краска: плитка 56×56 на холсте 750×500.
        pattern.setTransform(new DOMMatrix([0.5, 0, 0, 0.5, 0, 0]));
      } catch {
        // старые браузеры — без масштабирования узора
      }
      return pattern;
    }
    return "#0000ff";
  };

  /** Закрасить область layerIndex выбранным стилем (цвет или узор) на холсте. */
  const applyFill = useCallback((layerIndex: number, style: PaintStyle) => {
    const canvas = canvasRef.current;
    const layer = layerImgsRef.current.get(layerIndex);
    if (!canvas || !layer) return;
    const ctx = canvas.getContext("2d");
    const tmp = getTmpCanvas();
    const tctx = tmp.getContext("2d");
    if (!ctx || !tctx) return;
    tctx.globalCompositeOperation = "source-over";
    tctx.clearRect(0, 0, CW, CH);
    tctx.drawImage(layer, 0, 0, CW, CH);
    tctx.globalCompositeOperation = "source-in";
    tctx.fillStyle = styleFor(tctx, style);
    tctx.fillRect(0, 0, CW, CH);
    // Сначала стираем прежнюю заливку этой области, затем кладём новую.
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(layer, 0, 0, CW, CH);
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(tmp, 0, 0);
    ctx.restore();
  }, []);

  // Загрузка раскраски: карта областей (special), контуры и слои.
  useEffect(() => {
    let cancelled = false;
    dragRef.current = false;
    lastPaintedRef.current = -1;
    const initialFills = fillsRef.current;

    const layerNumbers = Object.keys(painting.layers)
      .map(Number)
      .sort((a, b) => a - b);

    const run = async () => {
      try {
        // 1) Карта областей: palette PNG, красный канал = номер области.
        const specialImg = await loadImage(painting.special);
        const sc = document.createElement("canvas");
        sc.width = painting.spW;
        sc.height = painting.spH;
        const sctx = sc.getContext("2d", { willReadFrequently: true });
        if (!sctx) throw new Error("canvas 2d недоступен");
        sctx.drawImage(specialImg, 0, 0);
        const imgData = sctx.getImageData(0, 0, painting.spW, painting.spH);

        // 2) Слои-области и контуры.
        const layerEntries = await Promise.all(
          layerNumbers.map(async (n) => {
            try {
              const img = await loadImage(painting.layers[String(n)].url);
              return [n, img] as const;
            } catch {
              return null;
            }
          }),
        );
        const linesImg = linesImgRef.current ?? (await loadImage(painting.lines).catch(() => null));

        // 3) Узорные краски, которые уже использованы в сохранённых заливках.
        const usedTiles = new Set<string>();
        for (const st of Object.values(initialFills)) {
          if (st.t === "tile") usedTiles.add(st.n);
        }
        await Promise.all(Array.from(usedTiles).map((n) => ensureTile(n)));

        if (cancelled) return;

        specialRef.current = { w: painting.spW, h: painting.spH, data: imgData.data };
        const map = new Map<number, HTMLImageElement>();
        for (const entry of layerEntries) {
          if (entry) map.set(entry[0], entry[1]);
        }
        layerImgsRef.current = map;
        void linesImg;

        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, CW, CH);
        // Восстанавливаем сохранённые заливки по порядку слоёв.
        for (const n of layerNumbers) {
          const st = initialFills[String(n)];
          if (st) applyFill(n, st);
        }
        setReady(true);
      } catch (err) {
        if (!cancelled) {
          console.error(err);
          setError("Не удалось загрузить раскраску. Обновите страницу.");
        }
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [painting, applyFill, ensureTile]);

  /** Номер области под точкой (нормированные координаты 0..1) или 0. */
  const regionAt = (nx: number, ny: number): number => {
    const special = specialRef.current;
    if (!special || nx < 0 || ny < 0 || nx >= 1 || ny >= 1) return 0;
    const sx = Math.min(special.w - 1, Math.floor(nx * special.w));
    const sy = Math.min(special.h - 1, Math.floor(ny * special.h));
    return special.data[(sy * special.w + sx) * 4];
  };

  const checkCompletion = () => {
    const layerNumbers = Object.keys(painting.layers);
    let total = 0;
    let filled = 0;
    for (const n of layerNumbers) {
      const area = painting.layers[n].area;
      total += area;
      if (fillsRef.current[n]) filled += area;
    }
    if (total > 0 && filled / total >= 0.985) {
      paintMarkCompleted(painting.id);
      setShowCongrats(true);
    }
  };

  const paintAt = (clientX: number, clientY: number, isDown: boolean) => {
    if (!ready) return;
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width < 5 || rect.height < 5) return;
    const nx = (clientX - rect.left) / rect.width;
    const ny = (clientY - rect.top) / rect.height;
    const idx = regionAt(nx, ny);
    if (idx <= 0 || !painting.layers[String(idx)]) {
      lastPaintedRef.current = -1;
      return;
    }
    if (!isDown && lastPaintedRef.current === idx) return;
    lastPaintedRef.current = idx;
    const style = selectedRef.current;
    if (samePaintStyle(fillsRef.current[String(idx)], style)) return;
    fillsRef.current = { ...fillsRef.current, [String(idx)]: style };
    setFills(fillsRef.current);
    applyFill(idx, style);
    paintSetFill(painting.id, idx, style);
    checkCompletion();
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    if (!ready) return;
    e.preventDefault();
    dragRef.current = true;
    lastPaintedRef.current = -1;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    paintAt(e.clientX, e.clientY, true);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    paintAt(e.clientX, e.clientY, false);
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    dragRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const clearAll = useCallback(() => {
    paintClearWork(painting.id);
    fillsRef.current = {};
    setFills({});
    bgRef.current = "";
    setBg("");
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, CW, CH);
    setShowCongrats(false);
    lastPaintedRef.current = -1;
  }, [painting.id]);

  const chooseBg = (url: string) => {
    bgRef.current = url;
    setBg(url);
    paintSetBg(painting.id, url);
  };

  const chooseTile = async (t: (typeof PAINT_TILE_COLORS)[number]) => {
    setSelectedTileUrl(t.url);
    await ensureTile(t.name);
    setSelected({ t: "tile", n: t.name });
  };

  /** Собрать итоговую картинку (фон + заливки + контуры) и скачать PNG. */
  const download = async () => {
    if (!ready || downloading) return;
    setDownloading(true);
    try {
      const out = document.createElement("canvas");
      out.width = CW;
      out.height = CH;
      const ctx = out.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, CW, CH);
      if (bgRef.current) {
        try {
          const bgImg = await loadImage(bgRef.current);
          ctx.drawImage(bgImg, 0, 0, CW, CH);
        } catch {
          // без фона
        }
      }
      if (canvasRef.current) ctx.drawImage(canvasRef.current, 0, 0);
      const linesImg = linesImgRef.current;
      if (linesImg && linesImg.complete && linesImg.naturalWidth > 0) {
        ctx.drawImage(linesImg, 0, 0, CW, CH);
      }
      const blob = await new Promise<Blob | null>((resolve) => out.toBlob(resolve, "image/png"));
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `eng-paint-${painting.id}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    } finally {
      setDownloading(false);
    }
  };

  const filledCount = Object.keys(fills).length;
  const totalCount = Object.keys(painting.layers).length;
  const selectedLabel = useMemo(() => {
    if (selected.t === "solid") {
      return PAINT_SOLID_COLORS.find((c) => c.color === selected.c)?.label ?? "Цвет";
    }
    return PAINT_TILE_COLORS.find((t) => t.name === selected.n)?.label ?? "Узор";
  }, [selected]);

  const bgLabel = PAINT_BG_OPTIONS.find((b) => b.url === bg)?.label ?? "Белый фон";

  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#fffaf2] text-foreground dark:bg-[#14110d]">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-rose-300/25 blur-[130px] dark:bg-rose-500/10" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-260px] left-[-160px] h-[520px] w-[620px] rounded-full bg-sky-300/25 blur-[130px] dark:bg-sky-500/10" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            data-testid="paint-back"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-white hover:text-foreground dark:bg-white/5 dark:hover:bg-white/10"
          >
            <span aria-hidden="true">←</span> К раскраскам
          </button>
          <div className="text-sm text-foreground/60">
            <span className="font-bold text-foreground">{painting.titleEn}</span>
            <span className="mx-1.5 text-foreground/30">·</span>
            {painting.titleRu}
          </div>
        </header>

        <div className="mt-4 flex flex-col items-center gap-5 lg:flex-row lg:items-start lg:justify-center">
          {/* Холст */}
          <div className="w-full max-w-[860px] flex-1">
            <div
              ref={stageRef}
              data-testid="paint-stage"
              className="relative mx-auto w-full cursor-crosshair touch-none select-none overflow-hidden rounded-[26px] border border-black/10 shadow-2xl shadow-black/20"
              style={{
                aspectRatio: "3 / 2",
                touchAction: "none",
                backgroundColor: "#ffffff",
                backgroundImage: bg ? `url("${bg}")` : undefined,
                backgroundSize: "100% 100%",
              }}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onContextMenu={(e) => e.preventDefault()}
              onDragStart={(e) => e.preventDefault()}
            >
              <canvas
                ref={canvasRef}
                width={CW}
                height={CH}
                data-testid="paint-canvas"
                className="pointer-events-none absolute inset-0 h-full w-full"
              />
              <img
                ref={linesImgRef}
                src={painting.lines}
                alt=""
                draggable={false}
                data-testid="paint-lines"
                className="pointer-events-none absolute inset-0 h-full w-full select-none"
              />
              {!ready && !error && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/80 text-sm text-neutral-500">
                  Загружаем раскраску…
                </div>
              )}
              {error && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/90 px-6 text-center text-sm text-red-600">
                  {error}
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                data-testid="paint-download"
                onClick={() => void download()}
                disabled={!ready || downloading}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-emerald-700 active:scale-95 disabled:opacity-50"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <path d="M12 3v12" />
                  <path d="m7 11 5 5 5-5" />
                  <path d="M4 20h16" />
                </svg>
                {downloading ? "Сохраняем…" : "Скачать картинку"}
              </button>
              <button
                type="button"
                data-testid="paint-clear"
                onClick={clearAll}
                className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/80 px-4 py-2 text-sm font-semibold text-foreground/75 shadow-sm transition-all hover:bg-white hover:text-foreground active:scale-95 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 6h18" />
                  <path d="M8 6V4h8v2" />
                  <path d="M19 6l-1 14H6L5 6" />
                  <path d="M10 11v6M14 11v6" />
                </svg>
                Очистить
              </button>
              <span className="ml-1 rounded-full bg-white/70 px-3 py-1.5 text-xs font-semibold text-foreground/55" data-testid="paint-progress">
                Закрашено {filledCount} из {totalCount}
              </span>
            </div>
            <p className="mx-auto mt-2 max-w-xl text-center text-xs leading-relaxed text-foreground/50">
              Выберите цвет справа и нажимайте на кусочек картинки — он закрасится. Можно вести мышкой или пальцем: всё, что встречается на пути, тоже раскрасится. Контуры и мелкие детали остаются чёрными.
            </p>
          </div>

          {/* Палитра */}
          <aside className="w-full shrink-0 rounded-[26px] border border-black/5 bg-white/85 p-4 shadow-[0_14px_40px_-18px_rgba(80,50,10,0.35)] lg:w-[320px] dark:border-white/10 dark:bg-white/5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/45">
                {tab === "colors" ? "Краски" : tab === "tiles" ? "Узорные краски" : "Фон"}
              </p>
              <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900" data-testid="paint-selected-label">
                {tab === "backs" ? bgLabel : selectedLabel}
              </span>
            </div>

            <div className="mt-3 flex gap-1.5 rounded-full border border-foreground/10 bg-white/70 p-1 dark:bg-white/5" role="tablist" aria-label="Палитра">
              {([
                { id: "colors", label: "Цвета", testId: "paint-tab-colors" },
                { id: "tiles", label: "Узоры", testId: "paint-tab-tiles" },
                { id: "backs", label: "Фон", testId: "paint-tab-backs" },
              ] as const).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  data-testid={t.testId}
                  onClick={() => setTab(t.id)}
                  className={`flex-1 rounded-full px-2 py-1.5 text-xs font-bold transition-colors ${
                    tab === t.id ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {tab === "colors" && (
              <div className="mt-4 grid grid-cols-9 gap-2" role="group" aria-label="Цвета" data-testid="paint-colors">
                {PAINT_SOLID_COLORS.map((c, i) => {
                  const active = selected.t === "solid" && selected.c === c.color && selectedTileUrl === "";
                  return (
                    <button
                      key={`${c.color}-${i}`}
                      type="button"
                      aria-label={c.label}
                      aria-pressed={active}
                      title={c.label}
                      data-testid={`paint-color-${i}`}
                      data-color={c.color}
                      onClick={() => {
                        setSelectedTileUrl("");
                        setSelected({ t: "solid", c: c.color });
                      }}
                      className={`aspect-square w-full rounded-full border-2 border-white shadow-md transition-transform ${
                        active ? "scale-110 ring-4 ring-neutral-900/75" : "hover:scale-110"
                      }`}
                      style={{ backgroundColor: c.color, boxShadow: "inset 0 0 0 1px rgba(0,0,0,0.15)" }}
                    />
                  );
                })}
              </div>
            )}

            {tab === "tiles" && (
              <div className="mt-4 grid max-h-[330px] grid-cols-6 gap-2 overflow-y-auto pr-1" role="group" aria-label="Узорные краски" data-testid="paint-tiles">
                {PAINT_TILE_COLORS.map((t) => {
                  const active = selected.t === "tile" && selected.n === t.name;
                  return (
                    <button
                      key={t.name}
                      type="button"
                      aria-label={`Узор: ${t.label}`}
                      aria-pressed={active}
                      title={t.label}
                      data-testid={`paint-tile-${t.name}`}
                      onClick={() => void chooseTile(t)}
                      className={`aspect-square w-full overflow-hidden rounded-xl border-2 border-white bg-white shadow-md transition-transform ${
                        active ? "scale-110 ring-4 ring-neutral-900/75" : "hover:scale-110"
                      }`}
                    >
                      <img src={t.url} alt="" draggable={false} className="h-full w-full object-contain p-0.5" />
                    </button>
                  );
                })}
              </div>
            )}

            {tab === "backs" && (
              <div className="mt-4 grid max-h-[330px] grid-cols-4 gap-2 overflow-y-auto pr-1" role="group" aria-label="Фон" data-testid="paint-backs">
                {PAINT_BG_OPTIONS.map((b, i) => {
                  const active = bg === b.url;
                  return (
                    <button
                      key={b.url || "white"}
                      type="button"
                      aria-label={b.label}
                      aria-pressed={active}
                      title={b.label}
                      data-testid={`paint-bg-${i}`}
                      onClick={() => chooseBg(b.url)}
                      className={`relative aspect-[3/2] w-full overflow-hidden rounded-lg border-2 bg-white shadow-sm transition-transform ${
                        active ? "scale-105 border-emerald-500 ring-2 ring-emerald-300" : "border-white hover:scale-105"
                      }`}
                    >
                      {b.url ? (
                        <img src={b.url} alt="" draggable={false} loading="lazy" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-[10px] font-semibold text-neutral-500">Белый</span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-4 rounded-2xl bg-white/70 p-3 text-xs leading-relaxed text-foreground/55 ring-1 ring-black/5 dark:bg-white/5">
              {tab === "colors" && "27 красок, как в оригинальном приложении. Выбранный цвет применяется к каждому кусочку, на который вы нажимаете."}
              {tab === "tiles" && "Узорные краски: область закрашивается повторяющимся рисунком (собака, кошка, яблоко, мяч и другие)."}
              {tab === "backs" && "Фон раскраски: белый или один из 40 узорных фонов. Фон сохраняется вместе с раскраской."}
            </div>
          </aside>
        </div>
      </div>

      {showCongrats && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          data-testid="paint-congrats"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowCongrats(false);
          }}
        >
          <div className="w-full max-w-sm rounded-[30px] bg-white p-5 text-center text-neutral-900 shadow-2xl">
            <img src={painting.preview} alt={painting.titleEn} draggable={false} className="mx-auto aspect-[3/2] w-full rounded-2xl object-contain" />
            <div className="mt-3 text-4xl" aria-hidden="true">🎉</div>
            <h2 className="mt-1 text-2xl font-extrabold">Молодец! Раскраска готова!</h2>
            <p className="mt-1 text-sm text-neutral-500">
              {painting.titleEn} · {painting.titleRu}
            </p>
            <div className="mt-4 grid gap-2">
              <button
                type="button"
                data-testid="paint-again"
                onClick={clearAll}
                className="rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700"
              >
                Раскрасить ещё раз
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-testid="paint-congrats-download"
                  onClick={() => void download()}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  Скачать
                </button>
                <button
                  type="button"
                  data-testid="paint-congrats-back"
                  onClick={onBack}
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  К раскраскам
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
