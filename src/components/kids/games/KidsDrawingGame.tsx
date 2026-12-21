/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsShell } from "@/components/kids/KidsShell";
import { kidsImg } from "@/components/kids/games/KidsStage";

const CANVAS_SIZE = 1024;

type SolidColor = { type: "solid"; label: string; color: string };
type PatternColor = { type: "pattern"; label: string; name: string };
type DrawColor = SolidColor | PatternColor;

const SOLID_COLORS: SolidColor[] = [
  { type: "solid", label: "Красный", color: "#ff0000" },
  { type: "solid", label: "Оранжевый", color: "#ff8000" },
  { type: "solid", label: "Жёлтый", color: "#ffff00" },
  { type: "solid", label: "Зелёный", color: "#00c000" },
  { type: "solid", label: "Синий", color: "#0000ff" },
  { type: "solid", label: "Фиолетовый", color: "#8000ff" },
  { type: "solid", label: "Чёрный", color: "#000000" },
  { type: "solid", label: "Коричневый", color: "#996633" },
  { type: "solid", label: "Серый", color: "#888888" },
  { type: "solid", label: "Белый", color: "#ffffff" },
  { type: "solid", label: "Голубой", color: "#00e5ff" },
];
// Узорные краски из оригинала (color1…color10).
const PATTERN_NAMES = Array.from({ length: 10 }, (_, i) => `color${i + 1}`);
const PATTERN_COLORS: PatternColor[] = PATTERN_NAMES.map((name, i) => ({ type: "pattern", label: `Узор ${i + 1}`, name }));

const BRUSHES = [
  { label: "Толстая кисть", width: 36 },
  { label: "Средняя кисть", width: 22 },
  { label: "Тонкая кисть", width: 11 },
];

export default function KidsDrawingGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [colorIndex, setColorIndex] = useState<number>(4); // синий по умолчанию (как в оригинале)
  const [brushIndex, setBrushIndex] = useState(1);
  const colorRef = useRef(colorIndex);
  colorRef.current = colorIndex;
  const brushRef = useRef(brushIndex);
  brushRef.current = brushIndex;
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });
  const patternImgsRef = useRef<Array<HTMLImageElement | null>>(Array(10).fill(null));
  const audioRef = useRef(audio);
  audioRef.current = audio;
  const [patternsReady, setPatternsReady] = useState(0);

  const allColors: DrawColor[] = [...SOLID_COLORS, ...PATTERN_COLORS];

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    clearCanvas();
    let cancelled = false;
    PATTERN_NAMES.forEach((name, i) => {
      const img = new Image();
      img.onload = () => {
        if (cancelled) return;
        patternImgsRef.current[i] = img;
        setPatternsReady((n) => n + 1);
      };
      img.src = kidsImg(name);
    });
    return () => {
      cancelled = true;
      audioRef.current.stopAll();
    };
  }, [clearCanvas]);

  /** Текущий стиль рисования: сплошной цвет или узор из картинки. */
  const currentStyle = (ctx: CanvasRenderingContext2D): string | CanvasPattern => {
    const selected = allColors[colorRef.current] ?? SOLID_COLORS[4];
    if (selected.type === "solid") return selected.color;
    const img = patternImgsRef.current[PATTERN_NAMES.indexOf(selected.name)];
    if (img && img.complete && img.naturalWidth > 0) {
      const pattern = ctx.createPattern(img, "repeat");
      if (pattern) return pattern;
    }
    return "#0000ff";
  };

  const brushWidth = () => {
    const base = BRUSHES[brushRef.current]?.width ?? 22;
    return base * (CANVAS_SIZE / 375);
  };

  const toCanvas = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toCanvas(e);
    drawingRef.current = true;
    lastRef.current = p;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const w = brushWidth();
    ctx.fillStyle = currentStyle(ctx);
    ctx.beginPath();
    ctx.arc(p.x, p.y, w / 2, 0, Math.PI * 2);
    ctx.fill();
    audio.playSfx("ding", 0.12);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const events = typeof e.nativeEvent.getCoalescedEvents === "function" ? e.nativeEvent.getCoalescedEvents() : [e.nativeEvent];
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = brushWidth();
    ctx.strokeStyle = currentStyle(ctx);
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    for (const ev of events) {
      const x = ((ev.clientX - rect.left) / rect.width) * CANVAS_SIZE;
      const y = ((ev.clientY - rect.top) / rect.height) * CANVAS_SIZE;
      ctx.lineTo(x, y);
      lastRef.current = { x, y };
    }
    ctx.stroke();
  };

  const onUp = () => {
    drawingRef.current = false;
  };

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      {/* Небо как в оригинале: голубые поля сверху и снизу, белый лист посередине */}
      <div className="relative mx-auto mt-4 w-full max-w-[600px] rounded-[28px] border border-black/10 bg-[#98dff5] p-3 shadow-2xl shadow-black/15 sm:p-4">
        <div className="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-2xl bg-white shadow-inner ring-1 ring-black/10">
          <canvas
            ref={canvasRef}
            data-testid="drawing-canvas"
            className="h-full w-full cursor-crosshair"
            style={{ touchAction: "none" }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
          />
        </div>

        <div className="mx-auto mt-3 w-full max-w-[520px]">
          <p className="mb-1.5 text-center text-xs font-semibold uppercase tracking-wider text-sky-900/60">Краски</p>
          <div className="flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Цвета">
            {SOLID_COLORS.map((c, i) => {
              const active = colorIndex === i;
              return (
                <button
                  key={c.color}
                  type="button"
                  aria-label={c.label}
                  aria-pressed={active}
                  data-testid={`draw-color-${i}`}
                  onClick={() => {
                    setColorIndex(i);
                    audio.playSfx("ding", 0.15);
                  }}
                  className={`h-8 w-8 rounded-full border-2 border-white shadow-md transition-transform sm:h-9 sm:w-9 ${active ? "scale-110 ring-4 ring-neutral-900/70" : "hover:scale-110"}`}
                  style={{ backgroundColor: c.color }}
                />
              );
            })}
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-2" role="group" aria-label="Узорные краски">
            {PATTERN_COLORS.map((c, i) => {
              const idx = SOLID_COLORS.length + i;
              const active = colorIndex === idx;
              return (
                <button
                  key={c.name}
                  type="button"
                  aria-label={c.label}
                  aria-pressed={active}
                  data-testid={`draw-color-${idx}`}
                  onClick={() => {
                    setColorIndex(idx);
                    audio.playSfx("ding", 0.15);
                  }}
                  className={`h-9 w-9 overflow-hidden rounded-xl border-2 border-white bg-white shadow-md transition-transform ${active ? "scale-110 ring-4 ring-neutral-900/70" : "hover:scale-110"}`}
                  title={patternsReady >= 0 ? c.label : undefined}
                >
                  <img src={kidsImg(c.name)} alt="" draggable={false} className="h-full w-full object-cover" />
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-center gap-3">
            {BRUSHES.map((b, i) => {
              const active = brushIndex === i;
              return (
                <button
                  key={b.label}
                  type="button"
                  aria-label={b.label}
                  aria-pressed={active}
                  data-testid={`draw-brush-${i}`}
                  onClick={() => setBrushIndex(i)}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 bg-white shadow-md transition-all ${
                    active ? "scale-105 border-neutral-900" : "border-white opacity-70 hover:opacity-100"
                  }`}
                >
                  <span className="rounded-full bg-neutral-900" style={{ width: b.width * 0.55 + 4, height: b.width * 0.55 + 4 }} />
                </button>
              );
            })}
            <button
              type="button"
              aria-label="Очистить лист"
              data-testid="drawing-clear"
              onClick={() => {
                clearCanvas();
                audio.playSfx("wrong", 0.25);
              }}
              className="ml-2 flex h-12 items-center gap-2 rounded-2xl border-2 border-white bg-white px-4 text-sm font-bold text-neutral-700 shadow-md transition-transform hover:scale-105 active:scale-95"
            >
              <img src={kidsImg("trash")} alt="" draggable={false} className="h-6 w-6 object-contain" />
              Очистить
            </button>
          </div>
        </div>
      </div>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Рисуйте пальцем или мышью на белом листе. Выбирайте цвет или узорную краску, меняйте толщину кисти, а корзина очистит лист.
      </p>
    </KidsShell>
  );
}
