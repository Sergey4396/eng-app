/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { KIDS_AUDIO_MAP } from "@/lib/kidsAssets";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsShell } from "@/components/kids/KidsShell";
import { KL_H, KL_W, KidsScaledStage, kidsImg, type LogicalPoint } from "@/components/kids/games/KidsStage";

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

const W = KL_W;
const H = KL_H;
const SPINNER_SIZE = W * 0.9;
const FIRE_SIZE = H * 0.12;
const SMALL_SIZE = H * 0.1;
const COLOR_SIZE = H * 0.08;
const CIRCLE_SIZE = H * 0.08;

function fireCenter() {
  return { x: H * 0.4, y: H - H * 0.075 };
}
function smallCenter() {
  return { x: H * 0.05, y: H - H * 0.065 };
}
function circleCenter() {
  return { x: H * 0.29, y: H - H * 0.07 };
}

export default function KidsSpinnerGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const [spinnerNum, setSpinnerNum] = useState(1);
  const [smallNum, setSmallNum] = useState(2);
  const timesRef = useRef(2);
  const [bgIdx, setBgIdx] = useState(0);
  const [nextIdx, setNextIdx] = useState(1);
  const [mode, setMode] = useState<0 | 1>(0);
  const [spinning, setSpinning] = useState(false);
  const modeRef = useRef<0 | 1>(0);
  const angleRef = useRef(0);
  const omegaRef = useRef(0);
  const spinnerImgRef = useRef<HTMLImageElement>(null);
  const textureRef = useRef("spinner1-min");
  const fireRef = useRef(false);
  const flamingRef = useRef(false);
  const flameT0Ref = useRef(0);
  const spinAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = useRef(audio);
  audioRef.current = audio;
  const spinningRef = useRef(false);

  const setTexture = (name: string) => {
    if (textureRef.current === name) return;
    textureRef.current = name;
    const el = spinnerImgRef.current;
    if (el) el.setAttribute("src", kidsImg(name));
  };

  // Синхронизируем текстуру с выбранным спиннером (кнопка «другой спиннер»).
  useEffect(() => {
    textureRef.current = `spinner${spinnerNum}-min`;
  }, [spinnerNum]);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const mult = (W / 320) * (W / 320);
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const fast = modeRef.current === 1;
      omegaRef.current *= Math.exp(-(fast ? 0.85 : 0.42) * dt);
      if (omegaRef.current < 0.03) omegaRef.current = 0;
      const omega = omegaRef.current;
      angleRef.current += omega * dt;
      if (spinnerImgRef.current) {
        spinnerImgRef.current.style.transform = `rotate(${angleRef.current}rad)`;
      }
      // Огненный режим: при быстром вращении спиннер полыхает кадрами 12–14.
      if (fireRef.current) {
        if (!flamingRef.current && omega > 5 * mult) {
          flamingRef.current = true;
          flameT0Ref.current = now;
        }
        if (flamingRef.current) {
          if (omega < 2 * mult) {
            flamingRef.current = false;
            setTexture("spinner11-min");
          } else {
            const frames = ["spinner12-min", "spinner13-min", "spinner14-min"];
            const idx = Math.floor((now - flameT0Ref.current) / 100) % 3;
            setTexture(frames[idx]);
          }
        }
      }
      // Звук вращения: громкость и тон зависят от скорости.
      const sound = spinAudioRef.current;
      if (sound) {
        const vol = Math.min(0.7, omega / (25 * mult));
        if (vol > 0.02) {
          sound.volume = vol;
          sound.playbackRate = Math.max(0.7, Math.min(1.9, 0.65 + omega / (12 * mult)));
          if (sound.paused) void sound.play().catch(() => {});
        } else if (!sound.paused) {
          sound.pause();
          try {
            sound.currentTime = 0;
          } catch {
            // ignore
          }
        }
      }
      if (spinningRef.current && omega === 0) {
        spinningRef.current = false;
        setSpinning(false);
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const url = KIDS_AUDIO_MAP.spinner;
    if (url) {
      const a = new Audio(url);
      a.loop = true;
      a.preload = "auto";
      a.volume = 0;
      spinAudioRef.current = a;
    }
    const audioApi = audioRef.current;
    const created = spinAudioRef.current;
    return () => {
      audioApi.stopAll();
      if (created) created.pause();
      spinAudioRef.current = null;
    };
  }, []);

  const onDown = (p: LogicalPoint) => {
    const dx = p.x - W / 2;
    const dy = p.y - H / 2;
    // Кнопки обрабатываются отдельно (stopPropagation), здесь — только сам спиннер.
    if (dx * dx + dy * dy <= (SPINNER_SIZE / 2) * (SPINNER_SIZE / 2)) {
      const mult = (W / 320) * (W / 320);
      musicGesture();
      if (modeRef.current === 0) {
        if (omegaRef.current < 25 * mult) {
          omegaRef.current = Math.min(25 * mult, omegaRef.current + 10 * mult);
        }
      } else if (omegaRef.current < 0.5) {
        omegaRef.current = 50 * mult;
      } else {
        omegaRef.current = 0;
      }
      const nowSpinning = omegaRef.current > 0;
      spinningRef.current = nowSpinning;
      setSpinning(nowSpinning);
      audio.playSfx("ding", 0.25);
    }
  };

  /** Разблокировка звука вращения в жесте пользователя. */
  const musicGesture = () => {
    const sound = spinAudioRef.current;
    if (sound && sound.paused) {
      sound.volume = 0.01;
      void sound.play().catch(() => {});
    }
  };

  const changeSpinner = () => {
    const t = timesRef.current;
    setSpinnerNum((t % 10) + 1);
    const next = t + 1;
    timesRef.current = next;
    setSmallNum((next % 10) + 1);
    omegaRef.current = 0;
    spinningRef.current = false;
    setSpinning(false);
    fireRef.current = false;
    flamingRef.current = false;
    textureRef.current = `spinner${(t % 10) + 1}-min`;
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

  const fire = () => {
    fireRef.current = true;
    flamingRef.current = false;
    setTexture("spinner11-min");
    musicGesture();
  };

  const hintLight = [0, 2, 3, 4, 6, 7].includes(bgIdx);
  const fc = fireCenter();
  const sc = smallCenter();
  const cc = circleCenter();

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <KidsScaledStage testId="spinner-game" maxWidth={430} className="mt-4" bg={SPINNER_COLORS[bgIdx]} onDown={onDown}>
        <div
          className="pointer-events-none absolute left-1/2 z-10 text-center"
          style={{
            top: H * 0.085,
            transform: "translate(-50%, -50%)",
            fontFamily: '"Marker Felt", "Chalkboard SE", cursive',
            fontSize: 19,
            color: hintLight ? "#1f2937" : "#ffffff",
            opacity: 0.78,
            whiteSpace: "nowrap",
          }}
        >
          {spinning ? "Крутится!" : "Нажмите на спиннер"}
        </div>

        <img
          ref={spinnerImgRef}
          src={kidsImg(`spinner${spinnerNum}-min`)}
          alt={`Спиннер №${spinnerNum}`}
          data-testid="spinner-main"
          draggable={false}
          className="pointer-events-none absolute select-none"
          style={{ width: SPINNER_SIZE, height: SPINNER_SIZE, left: (W - SPINNER_SIZE) / 2, top: (H - SPINNER_SIZE) / 2, willChange: "transform", zIndex: 2 }}
        />

        {/* Маленький спиннер — сменить игрушку */}
        <button
          type="button"
          aria-label="Другой спиннер"
          data-testid="spinner-change"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={changeSpinner}
          className="absolute z-10 cursor-pointer border-0 bg-transparent p-0 transition-transform active:scale-90"
          style={{ left: sc.x - SMALL_SIZE / 2, top: sc.y - SMALL_SIZE / 2, width: SMALL_SIZE, height: SMALL_SIZE }}
        >
          <img src={kidsImg(`spinner${smallNum}-min`)} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
        </button>

        {/* Квадрат — цвет фона */}
        <button
          type="button"
          aria-label="Сменить цвет фона"
          data-testid="spinner-color"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={changeBackground}
          className="absolute z-10 cursor-pointer border-2 border-black p-0 transition-transform active:scale-95"
          style={{
            left: H * 0.13,
            top: H - H * 0.03 - COLOR_SIZE,
            width: COLOR_SIZE,
            height: COLOR_SIZE,
            borderRadius: H * 0.012,
            backgroundColor: SPINNER_COLORS[nextIdx % SPINNER_COLORS.length],
            boxShadow: "0 0 0 2px rgba(0,0,0,0.35)",
          }}
        />

        {/* Круг — скорость */}
        <button
          type="button"
          aria-label={mode === 0 ? "Медленный режим. Переключить на быстрый" : "Быстрый режим. Переключить на медленный"}
          data-testid="spinner-mode"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={toggleMode}
          className="absolute z-10 cursor-pointer rounded-full border-2 border-black p-0"
          style={{
            left: cc.x - CIRCLE_SIZE / 2,
            top: cc.y - CIRCLE_SIZE / 2,
            width: CIRCLE_SIZE,
            height: CIRCLE_SIZE,
            backgroundColor: mode === 0 ? "#004444" : "#ff0000",
            boxShadow: "0 0 0 2px rgba(0,0,0,0.35)",
          }}
        />
        <div
          className="pointer-events-none absolute z-10 text-center text-black"
          style={{
            left: cc.x,
            top: cc.y + 5,
            transform: "translate(-50%, -50%)",
            fontFamily: '"Chalkduster", "Chalkboard SE", cursive',
            fontSize: 12,
            whiteSpace: "nowrap",
          }}
        >
          {mode === 0 ? "Slow" : "Fast"}
        </div>

        {/* Огонёк — огненный режим */}
        <button
          type="button"
          aria-label="Огненный спиннер"
          data-testid="spinner-fire"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={fire}
          className="absolute z-10 cursor-pointer border-0 bg-transparent p-0 transition-transform active:scale-90"
          style={{ left: fc.x - FIRE_SIZE / 2, top: fc.y - FIRE_SIZE / 2, width: FIRE_SIZE, height: FIRE_SIZE }}
        >
          <img src={kidsImg("spinner11-min")} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
        </button>
      </KidsScaledStage>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Нажимайте на спиннер — он раскрутится. Маленький спиннер меняет игрушку, квадрат — цвет фона, круг — скорость вращения Slow/Fast, огонёк — огненный режим.
      </p>
    </KidsShell>
  );
}
