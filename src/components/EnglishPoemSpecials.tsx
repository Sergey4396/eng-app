"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { enPoemImageUrl } from "@/lib/englishPoemsRuntime";

const MARKER_FONT =
  '"Marker Felt", "Chalkboard SE", "Comic Sans MS", "Segoe Print", cursive';
const CHALK_FONT = '"Chalkduster", "Chalkboard SE", "Comic Sans MS", cursive';

function image(name: string, fallback = "spinner1-min"): string {
  return enPoemImageUrl(name) ?? enPoemImageUrl(fallback) ?? "";
}

// ---------------------------------------------------------------------------
// Pen — рисование цветными чернилами поверх фона «9background».
// ---------------------------------------------------------------------------
const PEN_COLORS: Array<{ key: string; icon: string; css: string; label: string }> = [
  { key: "green", icon: "9green", css: "#00e000", label: "Зелёные чернила" },
  { key: "blue", icon: "9blue", css: "#0000ff", label: "Синие чернила" },
  { key: "pink", icon: "9pink", css: "#ff00ff", label: "Розовые чернила" },
];

export function EnPoemPenScene({
  w,
  h,
  playPoem,
  stopPoem,
  sfx,
}: {
  w: number;
  h: number;
  playPoem: (n: number | string) => void;
  stopPoem: () => void;
  sfx: (name: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const colorRef = useRef(PEN_COLORS[1].css);
  const [colorKey, setColorKey] = useState("blue");
  const drawingRef = useRef(false);
  const lastRef = useRef({ x: 0, y: 0 });
  const timersRef = useRef<number[]>([]);
  const [visible, setVisible] = useState({ label1: false, label2: false, green: false, blue: false, pink: false });
  const l1Ref = useRef<HTMLDivElement>(null);
  const l2Ref = useRef<HTMLButtonElement>(null);
  const [labelFit, setLabelFit] = useState({ l1: 1, l2: 1 });

  const fontSizeTitle = (28 * w) / 320;

  // В исходнике обе надписи — UIButton с adjustsFontSizeToFitWidth: ужимаем длинные
  // строки по ширине сцены (как и подписи стихов в рантайме).
  useEffect(() => {
    const measure = () => {
      const max = w * 0.94;
      const fit = (el: HTMLElement | null) => {
        if (!el) return 1;
        const width = el.scrollWidth;
        return width > max ? max / width : 1;
      };
      setLabelFit({ l1: fit(l1Ref.current), l2: fit(l2Ref.current) });
    };
    measure();
    const t1 = window.setTimeout(measure, 250);
    const t2 = window.setTimeout(measure, 1200);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      void document.fonts.ready.then(measure).catch(() => {});
    }
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [w]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();
  }, []);

  const startTimeline = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    stopPoem();
    clearCanvas();
    setVisible({ label1: false, label2: false, green: false, blue: false, pink: false });
    const schedule = (ms: number, fn: () => void) => {
      const id = window.setTimeout(fn, ms);
      timersRef.current.push(id);
    };
    schedule(500, () => {
      playPoem(9);
      setVisible({ label1: true, label2: false, green: false, blue: false, pink: false });
    });
    schedule(3500, () => setVisible((v) => ({ ...v, label2: true })));
    schedule(4000, () => setVisible((v) => ({ ...v, green: true })));
    schedule(4900, () => setVisible((v) => ({ ...v, blue: true })));
    schedule(6000, () => setVisible((v) => ({ ...v, pink: true })));
  }, [clearCanvas, playPoem, stopPoem]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = Math.round(w * 2);
    canvas.height = Math.round(h * 2);
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
    }
    startTimeline();
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      stopPoem();
    };
  }, [w, h, startTimeline, stopPoem]);

  const toStage = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * w,
      y: ((e.clientY - rect.top) / rect.height) * h,
    };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toStage(e);
    drawingRef.current = true;
    lastRef.current = p;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const lineWidth = Math.max(3, w * 0.012);
    ctx.fillStyle = colorRef.current;
    ctx.beginPath();
    ctx.arc(p.x, p.y, lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const ctx = e.currentTarget.getContext("2d");
    if (!ctx) return;
    const events = typeof e.nativeEvent.getCoalescedEvents === "function" ? e.nativeEvent.getCoalescedEvents() : [e.nativeEvent];
    const rect = e.currentTarget.getBoundingClientRect();
    ctx.strokeStyle = colorRef.current;
    ctx.lineWidth = Math.max(3, w * 0.012);
    ctx.beginPath();
    ctx.moveTo(lastRef.current.x, lastRef.current.y);
    for (const ev of events) {
      const x = ((ev.clientX - rect.left) / rect.width) * w;
      const y = ((ev.clientY - rect.top) / rect.height) * h;
      ctx.lineTo(x, y);
      lastRef.current = { x, y };
    }
    ctx.stroke();
  };

  const onUp = () => {
    drawingRef.current = false;
  };

  return (
    <div
      className="en-poem-canvas relative overflow-hidden bg-white"
      style={{ width: w, height: h }}
      data-special="pen"
    >
      <img
        src={image("9background")}
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 h-full w-full"
        style={{ objectFit: "fill" }}
      />
      <canvas
        ref={canvasRef}
        className="en-poem-pen-canvas absolute inset-0 h-full w-full"
        style={{ touchAction: "none", cursor: "crosshair" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      />

      <div
        ref={l1Ref}
        className="pointer-events-none absolute left-1/2 z-10 text-center leading-tight text-black"
        style={{
          top: `${(10.5 / 100) * h}px`,
          transform: `translate(-50%, -50%) scale(${labelFit.l1})`,
          fontFamily: MARKER_FONT,
          fontSize: fontSizeTitle,
          whiteSpace: "nowrap",
          opacity: visible.label1 ? 1 : 0,
          transition: "opacity 0.15s",
        }}
      >
        Pen can write with colored ink.
      </div>
      <button
        ref={l2Ref}
        type="button"
        aria-label="Прочитать стих ещё раз и очистить лист"
        className="absolute left-1/2 z-20 cursor-pointer border-0 bg-transparent p-0 leading-tight text-black"
        style={{
          top: `${(15.5 / 100) * h}px`,
          transform: `translate(-50%, -50%) scale(${labelFit.l2})`,
          fontFamily: MARKER_FONT,
          fontSize: fontSizeTitle,
          whiteSpace: "nowrap",
          opacity: visible.label2 ? 1 : 0,
          pointerEvents: visible.label2 ? "auto" : "none",
          transition: "opacity 0.15s",
        }}
        onClick={() => {
          if (!visible.label2) return;
          startTimeline();
        }}
      >
        Green and blue and even pink.
      </button>

      {PEN_COLORS.map((c, i) => {
        const shown = visible[c.key as "green" | "blue" | "pink"];
        const selected = colorKey === c.key;
        return (
          <button
            key={c.key}
            type="button"
            aria-label={c.label}
            aria-pressed={selected}
            className="absolute z-20 block cursor-pointer border-0 bg-transparent p-0 transition-opacity"
            style={{
              left: `${i * 30}%`,
              bottom: 0,
              width: `${w * 0.3}px`,
              height: `${w * 0.3}px`,
              opacity: shown ? 1 : 0,
              pointerEvents: shown ? "auto" : "none",
              transform: selected ? "scale(1.06)" : "scale(1)",
            }}
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => {
              sfx("changeColor");
              colorRef.current = c.css;
              setColorKey(c.key);
            }}
          >
            <img
              src={image(c.icon)}
              alt=""
              draggable={false}
              className="pointer-events-none h-full w-full object-contain"
              style={{
                filter: selected
                  ? "drop-shadow(0 0 0 rgba(0,0,0,0.4)) drop-shadow(0 3px 6px rgba(0,0,0,0.35))"
                  : "drop-shadow(0 2px 4px rgba(0,0,0,0.25))",
              }}
            />
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Spinner — интерактивная игрушка-спиннер из оригинального приложения.
// ---------------------------------------------------------------------------
const SPINNER_COLORS = [
  "#ffffff",
  "#0000ff",
  "#00ff00",
  "#ffff00",
  "#ff8000",
  "#ff00ff",
  "#aaaaaa",
  "#00ffff",
  "#9933cc",
  "#ff0000",
  "#000000",
];

export function EnPoemSpinnerScene({ w, h }: { w: number; h: number }) {
  const [spinnerNum, setSpinnerNum] = useState(1);
  const [smallNum, setSmallNum] = useState(2);
  const timesRef = useRef(2);
  const [bgIdx, setBgIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const [mode, setMode] = useState<0 | 1>(0);
  const modeRef = useRef<0 | 1>(0);
  const angleRef = useRef(0);
  const omegaRef = useRef(0);
  const spinnerElRef = useRef<HTMLImageElement>(null);
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(1, Math.max(0, (now - last) / 1000));
      last = now;
      const fast = modeRef.current === 1;
      omegaRef.current *= Math.exp(-(fast ? 0.85 : 0.42) * dt);
      if (omegaRef.current < 0.03) omegaRef.current = 0;
      angleRef.current += omegaRef.current * dt;
      if (spinnerElRef.current) {
        spinnerElRef.current.style.transform = `rotate(${angleRef.current}rad)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const spin = () => {
    const mult = (w / 320) * (w / 320);
    if (modeRef.current === 0) {
      if (omegaRef.current < 25 * mult) {
        omegaRef.current = Math.min(25 * mult, omegaRef.current + 10 * mult);
      }
    } else if (omegaRef.current < 0.5) {
      omegaRef.current = 50 * mult;
    } else {
      omegaRef.current = 0;
    }
    setSpinning(omegaRef.current > 0);
  };

  const changeSpinner = () => {
    const t = timesRef.current;
    setSpinnerNum((t % 10) + 1);
    const next = t + 1;
    timesRef.current = next;
    setSmallNum((next % 10) + 1);
    omegaRef.current = 0;
  };

  const changeBackground = () => {
    setBgIdx(nextIdx % SPINNER_COLORS.length);
    setNextIdx((nextIdx + 1) % SPINNER_COLORS.length);
  };

  const toggleMode = () => {
    const next = modeRef.current === 0 ? 1 : 0;
    modeRef.current = next;
    setMode(next);
  };

  const spinnerSize = w * 0.9;
  const smallSize = h * 0.1;
  const colorBtnSize = h * 0.08;
  const circleSize = h * 0.08;

  return (
    <div
      className="en-poem-canvas relative overflow-hidden"
      style={{ width: w, height: h, backgroundColor: SPINNER_COLORS[bgIdx], transition: "background-color 0.2s" }}
      data-special="spinner"
      onPointerDown={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * w;
        const y = ((e.clientY - rect.top) / rect.height) * h;
        const dx = x - w / 2;
        const dy = y - h / 2;
        if (dx * dx + dy * dy <= (spinnerSize / 2) * (spinnerSize / 2)) {
          spin();
        }
      }}
    >
      <img
        ref={spinnerElRef}
        src={image(`spinner${spinnerNum}-min`)}
        alt={`Спиннер №${spinnerNum}`}
        draggable={false}
        className="pointer-events-none absolute select-none"
        style={{
          width: spinnerSize,
          height: spinnerSize,
          left: (w - spinnerSize) / 2,
          top: (h - spinnerSize) / 2,
          willChange: "transform",
        }}
      />

      <button
        type="button"
        aria-label="Другой спиннер"
        className="absolute z-10 cursor-pointer border-0 bg-transparent p-0 active:scale-90"
        style={{ left: h * 0.05 - smallSize / 2, top: h - h * 0.065 - smallSize / 2, width: smallSize, height: smallSize, transition: "transform 0.1s" }}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={changeSpinner}
      >
        <img src={image(`spinner${smallNum}-min`)} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
      </button>

      <button
        type="button"
        aria-label="Сменить цвет фона"
        className="absolute z-10 cursor-pointer border-2 border-black p-0 active:scale-95"
        style={{
          left: h * 0.13,
          top: h - h * 0.03 - colorBtnSize,
          width: colorBtnSize,
          height: colorBtnSize,
          borderRadius: h * 0.012,
          backgroundColor: SPINNER_COLORS[nextIdx % SPINNER_COLORS.length],
          boxShadow: "0 0 0 2px rgba(0,0,0,0.35)",
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={changeBackground}
      />

      <button
        type="button"
        aria-label={mode === 0 ? "Медленный режим. Переключить на быстрый" : "Быстрый режим. Переключить на медленный"}
        className="absolute z-10 cursor-pointer rounded-full border-2 border-black p-0"
        style={{
          left: h * 0.29 - circleSize / 2,
          top: h - h * 0.07 - circleSize / 2,
          width: circleSize,
          height: circleSize,
          backgroundColor: mode === 0 ? "#004444" : "#ff0000",
          boxShadow: "0 0 0 2px rgba(0,0,0,0.35)",
        }}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={toggleMode}
      />
      <div
        className="pointer-events-none absolute z-10 text-center text-black"
        style={{
          left: h * 0.29,
          top: h - h * 0.06,
          transform: "translate(-50%, -50%)",
          fontFamily: CHALK_FONT,
          fontSize: Math.max(10, (10 * w) / 320),
          whiteSpace: "nowrap",
        }}
      >
        {mode === 0 ? "Slow" : "Fast"}
      </div>

      <div
        className="pointer-events-none absolute left-1/2 text-center"
        style={{
          top: h * 0.085,
          transform: "translate(-50%, -50%)",
          fontFamily: MARKER_FONT,
          fontSize: w * 0.048,
          color: [0, 2, 3, 4, 6, 7].includes(bgIdx) ? "#1f2937" : "#ffffff",
          opacity: 0.78,
          whiteSpace: "nowrap",
        }}
      >
        {spinning ? "Крутится!" : "Нажмите на спиннер"}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Info — краткая справка о разделе (вместо экрана покупок из iOS-приложения).
// ---------------------------------------------------------------------------
export function EnPoemInfoScene({ w, h }: { w: number; h: number }) {
  const pad = w * 0.075;
  return (
    <div
      className="en-poem-info absolute inset-0 overflow-y-auto bg-[#e6f2ff] text-neutral-800"
      style={{ width: w, height: h, padding: `${pad}px ${pad}px`, touchAction: "pan-y" }}
      data-special="info"
    >
      <div className="flex min-h-full flex-col justify-center" style={{ gap: w * 0.035 }}>
        <div
          className="rounded-3xl bg-white/85 shadow-sm"
          style={{ padding: w * 0.06, boxShadow: "0 10px 30px rgba(30,64,175,0.10)" }}
        >
          <p className="font-bold uppercase tracking-wider text-sky-600" style={{ fontSize: w * 0.032 }}>
            English Poems
          </p>
          <h2 className="mt-1 font-bold leading-tight" style={{ fontSize: w * 0.068 }}>
            25 интерактивных стихов
          </h2>
          <p className="mt-2 leading-snug text-neutral-600" style={{ fontSize: w * 0.04 }}>
            Второй сборник после «Стихов ABC»: короткие английские стихи с картинками,
            озвучкой и живыми героями. Каждое слово можно потрогать.
          </p>
        </div>

        <div
          className="rounded-3xl bg-white/85 shadow-sm"
          style={{ padding: w * 0.055, boxShadow: "0 10px 30px rgba(30,64,175,0.10)", fontSize: w * 0.038 }}
        >
          <p className="font-bold" style={{ fontSize: w * 0.045 }}>
            Как играть
          </p>
          <ul className="mt-2 space-y-2 leading-snug text-neutral-700">
            <li>• Нажимайте на героев и предметы — они оживают и говорят.</li>
            <li>• Нажмите на вторую строчку стиха — сцена начнётся заново.</li>
            <li>• «Рисование» — рисуйте цветными чернилами поверх стиха.</li>
            <li>• «Спиннер» — раскрутите игрушку и меняйте её вид и цвет фона.</li>
          </ul>
        </div>

        <div
          className="rounded-3xl bg-white/85 text-center shadow-sm"
          style={{ padding: w * 0.045, boxShadow: "0 10px 30px rgba(30,64,175,0.10)", fontSize: w * 0.036 }}
        >
          <p className="text-neutral-600">
            Все стихи озвучены. Включите звук и слушайте, как звучит английская речь.
          </p>
        </div>
      </div>
    </div>
  );
}
