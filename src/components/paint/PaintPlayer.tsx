"use client";

/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-hooks/refs -- движок раскраски работает с canvas, изображениями и ref-состоянием */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { PaintPainting } from "@/lib/paintData";
import { PAINT_BG_OPTIONS, PAINT_SOLID_COLORS, PAINT_TILE_COLORS } from "@/lib/paintPalette";
import {
  paintAddStroke,
  paintClearWork,
  paintMarkCompleted,
  paintSetBg,
  usePaintProgress,
  type PaintStroke,
  type PaintStyle,
} from "@/lib/paintStore";

const CW = 750;
const CH = 500;
/** Доля закрашенной площади картины, после которой раскраска считается готовой. */
const COMPLETE_COVERAGE = 0.9;

/** Ширины кисти в пикселях холста 750×500 (пропорции оригинала: 4 толщины). */
const BRUSHES: Array<{ w: number; label: string }> = [
  { w: 14, label: "Тонкая" },
  { w: 40, label: "Средняя" },
  { w: 80, label: "Широкая" },
  { w: 130, label: "Очень широкая" },
];
const DEFAULT_BRUSH = 1;

const TILE_URLS: Record<string, string> = Object.fromEntries(PAINT_TILE_COLORS.map((t) => [t.name, t.url]));

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Не загрузилась картинка ${url}`));
    img.src = url;
  });
}

function makeCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = CW;
  c.height = CH;
  return c;
}

type PaletteTab = "colors" | "tiles" | "backs";

type Buffers = { stroke: HTMLCanvasElement; shape: HTMLCanvasElement; color: HTMLCanvasElement };

type DragState = { active: boolean; pointerId: number; stroke: PaintStroke | null };

export default function PaintPlayer({
  painting,
  onBack,
}: {
  painting: PaintPainting;
  onBack: () => void;
}) {
  const progress = usePaintProgress();

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const linesImgRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const buffersRef = useRef<Buffers | null>(null);
  const specialRef = useRef<{ w: number; h: number; data: Uint8ClampedArray } | null>(null);
  const layerImgsRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const paintableRef = useRef<{ mask: Uint8Array; total: number } | null>(null);
  const tileImgsRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const tilePromisesRef = useRef<Map<string, Promise<HTMLImageElement | null>>>(new Map());
  const dragRef = useRef<DragState>({ active: false, pointerId: -1, stroke: null });

  const initialWork = progress.works[painting.id];
  const [ready, setReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const strokesRef = useRef<PaintStroke[]>(initialWork?.strokes ?? []);
  const [bg, setBg] = useState(() => initialWork?.bg ?? "");
  const bgRef = useRef(bg);
  const [coverage, setCoverage] = useState(0);
  const [tab, setTab] = useState<PaletteTab>("colors");
  const [selected, setSelected] = useState<PaintStyle>({ t: "solid", c: "#0000ff" });
  const selectedRef = useRef(selected);
  selectedRef.current = selected;
  const [selectedTileUrl, setSelectedTileUrl] = useState("");
  const [brushIdx, setBrushIdx] = useState(DEFAULT_BRUSH);
  const brushRef = useRef(BRUSHES[DEFAULT_BRUSH].w);
  const [showCongrats, setShowCongrats] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const getBuffers = () => {
    if (!buffersRef.current) {
      buffersRef.current = { stroke: makeCanvas(), shape: makeCanvas(), color: makeCanvas() };
    }
    return buffersRef.current;
  };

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

  const styleFor = (ctx: CanvasRenderingContext2D, style: PaintStyle): string | CanvasPattern => {
    if (style.t === "solid") return style.c;
    const img = tileImgsRef.current.get(style.n);
    if (!img) return "#0000ff";
    const pattern = ctx.createPattern(img, "repeat");
    if (pattern) {
      try {
        // Узорная краска: плитка 112 px × 0.6 ≈ 67 px на холсте 750×500.
        pattern.setTransform(new DOMMatrix([0.6, 0, 0, 0.6, 0, 0]));
      } catch {
        // старые браузеры — без масштабирования узора
      }
      return pattern;
    }
    return "#0000ff";
  };

  /**
   * Нарисовать штрих кисти на основном холсте.
   * Кисть оставляет след только там, где прошёл указатель, и обрезается маской области (слоя):
   * выйти за пределы кусочка, в котором начат штрих, нельзя.
   */
  const renderStroke = useCallback((ctx: CanvasRenderingContext2D, stroke: PaintStroke, layer: HTMLImageElement) => {
    const { stroke: strokeCanvas, shape: shapeCanvas, color: colorCanvas } = getBuffers();
    const sctx = strokeCanvas.getContext("2d");
    const shctx = shapeCanvas.getContext("2d");
    const cctx = colorCanvas.getContext("2d");
    if (!sctx || !shctx || !cctx) return;

    const pts = stroke.pts;
    const count = Math.floor(pts.length / 2);
    if (count < 1) return;
    const radius = stroke.w / 2;
    const px = (i: number) => pts[i * 2] * CW;
    const py = (i: number) => pts[i * 2 + 1] * CH;

    // 1) След кисти: круглая клякса в точке нажатия и линия с круглым концом по пути указателя.
    sctx.globalCompositeOperation = "source-over";
    sctx.clearRect(0, 0, CW, CH);
    sctx.fillStyle = "#000";
    sctx.strokeStyle = "#000";
    sctx.lineCap = "round";
    sctx.lineJoin = "round";
    sctx.lineWidth = stroke.w;
    sctx.beginPath();
    sctx.arc(px(0), py(0), radius, 0, Math.PI * 2);
    sctx.fill();
    if (count > 1) {
      sctx.beginPath();
      sctx.moveTo(px(0), py(0));
      for (let i = 1; i < count; i += 1) sctx.lineTo(px(i), py(i));
      sctx.stroke();
      sctx.beginPath();
      sctx.arc(px(count - 1), py(count - 1), radius, 0, Math.PI * 2);
      sctx.fill();
    }

    // 2) Пересечение следа с маской области: за пределы своей области краска не выходит.
    shctx.globalCompositeOperation = "source-over";
    shctx.clearRect(0, 0, CW, CH);
    shctx.drawImage(strokeCanvas, 0, 0);
    shctx.globalCompositeOperation = "destination-in";
    shctx.drawImage(layer, 0, 0, CW, CH);
    shctx.globalCompositeOperation = "source-over";

    // 3) Стираем старую краску под новым штрихом (перекрашивание) и кладём новый цвет/узор.
    ctx.save();
    ctx.globalCompositeOperation = "destination-out";
    ctx.drawImage(shapeCanvas, 0, 0);
    ctx.restore();

    cctx.globalCompositeOperation = "source-over";
    cctx.clearRect(0, 0, CW, CH);
    cctx.drawImage(shapeCanvas, 0, 0);
    cctx.globalCompositeOperation = "source-in";
    cctx.fillStyle = styleFor(cctx, stroke.style);
    cctx.fillRect(0, 0, CW, CH);
    cctx.globalCompositeOperation = "source-over";

    ctx.drawImage(colorCanvas, 0, 0);
  }, []);

  /** Доля закрашенных пикселей среди всех «раскрашиваемых» (внутри областей). */
  const computeCoverage = useCallback((): number => {
    const canvas = canvasRef.current;
    const paintable = paintableRef.current;
    if (!canvas || !paintable || paintable.total === 0) return 0;
    const ctx = canvas.getContext("2d");
    if (!ctx) return 0;
    const data = ctx.getImageData(0, 0, CW, CH).data;
    const mask = paintable.mask;
    let painted = 0;
    for (let i = 0; i < mask.length; i += 1) {
      if (mask[i] && data[i * 4 + 3] > 127) painted += 1;
    }
    return painted / paintable.total;
  }, []);

  // Загрузка раскраски: карта областей (special), контуры, слои и восстановление штрихов.
  useEffect(() => {
    let cancelled = false;
    dragRef.current = { active: false, pointerId: -1, stroke: null };
    const savedStrokes = strokesRef.current;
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

        // 2) Слои-области.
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

        // 3) Узорные краски, которые уже использованы в сохранённых штрихах.
        const usedTiles = new Set<string>();
        for (const st of savedStrokes) {
          if (st.style.t === "tile") usedTiles.add(st.style.n);
        }
        await Promise.all(Array.from(usedTiles).map((n) => ensureTile(n)));

        if (cancelled) return;

        specialRef.current = { w: painting.spW, h: painting.spH, data: imgData.data };
        const map = new Map<number, HTMLImageElement>();
        for (const entry of layerEntries) {
          if (entry) map.set(entry[0], entry[1]);
        }
        layerImgsRef.current = map;

        // 4) Маска «раскрашиваемых» пикселей: объединение всех слоёв (непрозрачные пиксели).
        const { shape: unionCanvas } = getBuffers();
        const uctx = unionCanvas.getContext("2d", { willReadFrequently: true });
        if (uctx) {
          uctx.globalCompositeOperation = "source-over";
          uctx.clearRect(0, 0, CW, CH);
          for (const n of layerNumbers) {
            const img = map.get(n);
            if (img) uctx.drawImage(img, 0, 0, CW, CH);
          }
          const union = uctx.getImageData(0, 0, CW, CH).data;
          const mask = new Uint8Array(CW * CH);
          let total = 0;
          for (let i = 0; i < mask.length; i += 1) {
            if (union[i * 4 + 3] >= 250) {
              mask[i] = 1;
              total += 1;
            }
          }
          paintableRef.current = { mask, total };
          uctx.clearRect(0, 0, CW, CH);
        }

        // 5) Восстанавливаем сохранённые штрихи по порядку.
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (ctx) ctx.clearRect(0, 0, CW, CH);
        if (ctx) {
          for (const stroke of savedStrokes) {
            const layer = map.get(stroke.r);
            if (layer) renderStroke(ctx, stroke, layer);
          }
        }
        if (cancelled) return;
        setCoverage(computeCoverage());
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
  }, [painting, renderStroke, ensureTile, computeCoverage]);

  /** Номер области под точкой (нормированные координаты 0..1) или 0. */
  const regionAt = (nx: number, ny: number): number => {
    const special = specialRef.current;
    if (!special || nx < 0 || ny < 0 || nx >= 1 || ny >= 1) return 0;
    const sx = Math.min(special.w - 1, Math.floor(nx * special.w));
    const sy = Math.min(special.h - 1, Math.floor(ny * special.h));
    return special.data[(sy * special.w + sx) * 4];
  };

  const normPoint = (clientX: number, clientY: number) => {
    const stage = stageRef.current;
    if (!stage) return null;
    const rect = stage.getBoundingClientRect();
    if (rect.width < 5 || rect.height < 5) return null;
    return { nx: (clientX - rect.left) / rect.width, ny: (clientY - rect.top) / rect.height };
  };

  const paintCurrentStroke = () => {
    const drag = dragRef.current;
    const stroke = drag.stroke;
    const canvas = canvasRef.current;
    if (!stroke || !canvas) return;
    const layer = layerImgsRef.current.get(stroke.r);
    const ctx = canvas.getContext("2d");
    if (!layer || !ctx) return;
    renderStroke(ctx, stroke, layer);
  };

  const finishStroke = () => {
    const drag = dragRef.current;
    const stroke = drag.stroke;
    dragRef.current = { active: false, pointerId: -1, stroke: null };
    if (!stroke || stroke.pts.length < 2) return;
    paintCurrentStroke();
    strokesRef.current = [...strokesRef.current, stroke];
    paintAddStroke(painting.id, stroke);
    const cov = computeCoverage();
    setCoverage(cov);
    if (cov >= COMPLETE_COVERAGE) {
      paintMarkCompleted(painting.id);
      setShowCongrats(true);
    }
  };

  const moveRing = (clientX: number, clientY: number) => {
    const ring = ringRef.current;
    const pt = normPoint(clientX, clientY);
    if (!ring || !pt) return;
    const inside = pt.nx >= 0 && pt.nx <= 1 && pt.ny >= 0 && pt.ny <= 1;
    ring.style.opacity = inside ? "1" : "0";
    ring.style.left = `${pt.nx * 100}%`;
    ring.style.top = `${pt.ny * 100}%`;
  };

  const hideRing = () => {
    const ring = ringRef.current;
    if (ring) ring.style.opacity = "0";
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (!ready) return;
    e.preventDefault();
    const pt = normPoint(e.clientX, e.clientY);
    if (!pt) return;
    const idx = regionAt(pt.nx, pt.ny);
    if (idx <= 0 || !layerImgsRef.current.has(idx)) return;
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      stroke: {
        r: idx,
        style: selectedRef.current,
        w: brushRef.current,
        pts: [Number(pt.nx.toFixed(4)), Number(pt.ny.toFixed(4))],
      },
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    paintCurrentStroke();
    if (e.pointerType === "mouse") moveRing(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") moveRing(e.clientX, e.clientY);
    const drag = dragRef.current;
    if (!drag.active || !drag.stroke || drag.pointerId !== e.pointerId) return;
    const pt = normPoint(e.clientX, e.clientY);
    if (!pt) return;
    const nx = Number(pt.nx.toFixed(4));
    const ny = Number(pt.ny.toFixed(4));
    const pts = drag.stroke.pts;
    const len = pts.length;
    // Не добавляем точки, которые почти не сдвинулись (меньше 1.5 px холста).
    const dx = (nx - pts[len - 2]) * CW;
    const dy = (ny - pts[len - 1]) * CH;
    if (dx * dx + dy * dy < 2.25) return;
    drag.stroke = { ...drag.stroke, pts: [...pts, nx, ny] };
    paintCurrentStroke();
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    finishStroke();
  };

  const onPointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;
    finishStroke();
  };

  const clearAll = useCallback(() => {
    paintClearWork(painting.id);
    strokesRef.current = [];
    bgRef.current = "";
    setBg("");
    setCoverage(0);
    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, CW, CH);
    setShowCongrats(false);
    dragRef.current = { active: false, pointerId: -1, stroke: null };
  }, [painting.id]);

  const chooseBg = (url: string) => {
    bgRef.current = url;
    setBg(url);
    paintSetBg(painting.id, url);
  };

  const chooseBrush = (idx: number) => {
    setBrushIdx(idx);
    brushRef.current = BRUSHES[idx].w;
  };

  const chooseTile = async (t: (typeof PAINT_TILE_COLORS)[number]) => {
    setSelectedTileUrl(t.url);
    await ensureTile(t.name);
    setSelected({ t: "tile", n: t.name });
  };

  /** Собрать итоговую картинку (фон + раскрашенные штрихи + контуры) и скачать PNG. */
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

  const selectedLabel = useMemo(() => {
    if (selected.t === "solid") {
      return PAINT_SOLID_COLORS.find((c) => c.color === selected.c)?.label ?? "Цвет";
    }
    return PAINT_TILE_COLORS.find((t) => t.name === selected.n)?.label ?? "Узор";
  }, [selected]);

  const bgLabel = PAINT_BG_OPTIONS.find((b) => b.url === bg)?.label ?? "Белый фон";
  const percent = coverage <= 0 ? 0 : Math.max(1, Math.round(coverage * 100));
  const brush = BRUSHES[brushIdx];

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
              onPointerCancel={onPointerCancel}
              onPointerLeave={(e) => {
                if (e.pointerType === "mouse") hideRing();
              }}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") moveRing(e.clientX, e.clientY);
              }}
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
              {/* Кольцо-курсор, показывающее ширину кисти */}
              <div
                ref={ringRef}
                aria-hidden="true"
                data-testid="paint-ring"
                className="pointer-events-none absolute z-20 rounded-full border-2 border-neutral-900/70 bg-neutral-900/5 opacity-0 shadow-[0_0_0_1px_rgba(255,255,255,0.7)]"
                style={{
                  width: `${(brush.w / CW) * 100}%`,
                  aspectRatio: "1 / 1",
                  transform: "translate(-50%, -50%)",
                }}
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
                Закрашено {percent}%
              </span>
            </div>
            <p className="mx-auto mt-2 max-w-xl text-center text-xs leading-relaxed text-foreground/50">
              Выберите цвет и ширину кисти, затем ведите мышкой или пальцем по картинке — краска ложится только туда, где вы провели, и не выходит за
              границы кусочка, в котором начат штрих. Тонкая кисть — для мелких деталей, широкая — для больших областей.
            </p>
          </div>

          {/* Палитра */}
          <aside className="w-full shrink-0 rounded-[26px] border border-black/5 bg-white/85 p-4 shadow-[0_14px_40px_-18px_rgba(80,50,10,0.35)] lg:w-[320px] dark:border-white/10 dark:bg-white/5">
            {/* Ширина кисти */}
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/45">Кисть</p>
              <span className="rounded-full bg-sky-100 px-2.5 py-1 text-xs font-bold text-sky-900" data-testid="paint-brush-label">
                {brush.label}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-4 gap-2" role="group" aria-label="Ширина кисти" data-testid="paint-brushes">
              {BRUSHES.map((b, i) => {
                const active = brushIdx === i;
                const dot = Math.max(4, Math.round((b.w / 130) * 24));
                return (
                  <button
                    key={b.w}
                    type="button"
                    aria-label={`Кисть: ${b.label}`}
                    aria-pressed={active}
                    title={`${b.label} кисть`}
                    data-testid={`paint-brush-${i}`}
                    data-brush-width={b.w}
                    onClick={() => chooseBrush(i)}
                    className={`flex h-11 items-center justify-center rounded-2xl border-2 transition-all active:scale-95 ${
                      active
                        ? "border-sky-500 bg-sky-50 shadow-sm ring-2 ring-sky-200 dark:bg-sky-500/15 dark:ring-sky-500/30"
                        : "border-black/5 bg-white hover:border-sky-300 dark:border-white/10 dark:bg-white/5"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`block rounded-full ${active ? "bg-sky-600" : "bg-foreground/55"}`}
                      style={{ width: dot, height: dot }}
                    />
                  </button>
                );
              })}
            </div>

            <div className="my-3 h-px bg-foreground/10" />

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
              {tab === "colors" && "27 красок, как в оригинальном приложении. Выберите ширину кисти и ведите по кусочку — закрашивается только след кисти внутри этого кусочка."}
              {tab === "tiles" && "Узорные краски: след кисти заполняется повторяющимся рисунком (собака, кошка, яблоко, мяч и другие)."}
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
