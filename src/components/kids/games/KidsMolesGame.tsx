/* eslint-disable react-hooks/refs, react-hooks/immutability -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { kidsSetBest, useKidsStore } from "@/lib/kidsStore";
import { KidsShell } from "@/components/kids/KidsShell";
import { KL_H, KL_W, KidsScaledStage, kidsImg, type LogicalPoint } from "@/components/kids/games/KidsStage";

const HOLE_W = KL_W * 0.3; // 112.5
const COLS_X = [KL_W * 0.2, KL_W * 0.5, KL_W * 0.8];
const ROWS_Y = [KL_H * 0.38, KL_H * 0.24, KL_H * 0.1]; // SpriteKit y (снизу вверх)
const HAMMER_W = KL_W * 0.3;
const HAMMER_H = (HAMMER_W * 512) / 398;
const CARROT_SIZE = KL_W * 0.07;

type HoleStatus = "idle" | "rising" | "up" | "stealing" | "hitBit" | "falling";
type Hole = {
  id: number;
  x: number;
  y: number; // SpriteKit y (от низа)
  status: HoleStatus;
  t0: number;
  canHit: boolean;
  hideAt: number;
  frame: string;
  img: HTMLImageElement | null;
  box: HTMLDivElement | null;
};

type Hammer = { id: number; x: number; y: number; t0: number; el: HTMLImageElement | null };

function makeHoles(): Hole[] {
  const out: Hole[] = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      out.push({ id: row * 3 + col, x: COLS_X[col], y: ROWS_Y[row], status: "idle", t0: 0, canHit: false, hideAt: 0, frame: "MoleFirstHole-0", img: null, box: null });
    }
  }
  return out;
}

function difficulty(score: number): { waitMs: number; maxAtOnce: number } {
  if (score >= 250) return { waitMs: 0, maxAtOnce: 9 };
  if (score >= 200) return { waitMs: 100, maxAtOnce: 8 };
  if (score >= 150) return { waitMs: 200, maxAtOnce: 7 };
  if (score >= 100) return { waitMs: 300, maxAtOnce: 6 };
  if (score >= 60) return { waitMs: 400, maxAtOnce: 5 };
  if (score >= 50) return { waitMs: 600, maxAtOnce: 4 };
  if (score >= 40) return { waitMs: 800, maxAtOnce: 3 };
  if (score >= 30) return { waitMs: 1000, maxAtOnce: 3 };
  if (score >= 20) return { waitMs: 1500, maxAtOnce: 2 };
  if (score >= 10) return { waitMs: 2000, maxAtOnce: 2 };
  return { waitMs: 2500, maxAtOnce: 1 };
}

export default function KidsMolesGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const { best } = useKidsStore();
  const [phase, setPhase] = useState<"ready" | "playing">("ready");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [carrotsLeft, setCarrotsLeft] = useState(10);
  const [hammers, setHammers] = useState<Hammer[]>([]);
  const holesRef = useRef<Hole[]>(makeHoles());
  const hammersRef = useRef<Hammer[]>([]);
  const spawnAccRef = useRef(0);
  const nextHammerIdRef = useRef(1);
  const audioRef = useRef(audio);
  audioRef.current = audio;
  const bestRef = useRef(best);
  bestRef.current = best;

  // Принудительная перерисовка стартового окна после обновления рекорда.
  const startGame = () => {
    const holes = holesRef.current;
    for (const h of holes) {
      h.status = "idle";
      h.canHit = false;
      h.frame = "MoleFirstHole-0";
      if (h.img) h.img.src = kidsImg(h.frame);
      if (h.box) h.box.dataset.status = "idle";
    }
    scoreRef.current = 0;
    setScore(0);
    setCarrotsLeft(10);
    spawnAccRef.current = 0;
    hammersRef.current = [];
    setHammers([]);
    setPhase("playing");
  };

  const backToStart = () => {
    phaseRef.current = "ready";
    setPhase("ready");
    for (const h of holesRef.current) {
      h.status = "idle";
      h.canHit = false;
      h.frame = "MoleFirstHole-0";
      if (h.img) h.img.src = kidsImg(h.frame);
      if (h.box) h.box.dataset.status = "idle";
    }
    hammersRef.current = [];
    setHammers([]);
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const holes = holesRef.current;

      if (phaseRef.current === "playing") {
        const { waitMs, maxAtOnce } = difficulty(scoreRef.current);
        spawnAccRef.current += dt;
        if (spawnAccRef.current >= 1 / 3) {
          spawnAccRef.current = 0;
          const outCount = holes.filter((h) => h.status !== "idle").length;
          if (outCount < maxAtOnce) {
            const candidate = holes[Math.floor(Math.random() * holes.length)];
            if (candidate.status === "idle") {
              candidate.status = "rising";
              candidate.t0 = now;
              candidate.canHit = true;
            }
          }
        }
        for (const h of holes) {
          let nextFrame = h.frame;
          if (h.status === "rising") {
            const t = now - h.t0;
            if (t >= 300) {
              h.status = "up";
              h.t0 = now;
              h.hideAt = now + waitMs;
              nextFrame = "MoleFirstHole-6";
            } else {
              nextFrame = `MoleFirstHole-${Math.min(6, 1 + Math.floor(t / 50))}`;
            }
          } else if (h.status === "up") {
            nextFrame = "MoleFirstHole-6";
            if (now >= h.hideAt) {
              h.status = "stealing";
              h.t0 = now;
              h.canHit = false;
            }
          } else if (h.status === "stealing") {
            const t = now - h.t0;
            if (t >= 1200) {
              h.status = "idle";
              nextFrame = "MoleFirstHole-0";
              audioRef.current.playSfx("moleHide", 0.7);
              setCarrotsLeft((c) => Math.max(0, c - 1));
            } else {
              nextFrame = `moleWithCarrot${Math.min(12, 1 + Math.floor(t / 100))}`;
            }
          } else if (h.status === "hitBit") {
            const t = now - h.t0;
            if (t >= 500) {
              h.status = "falling";
              h.t0 = now;
              nextFrame = "FallingMoleFirst-0";
            } else {
              nextFrame = "MoleBitFirst";
            }
          } else if (h.status === "falling") {
            const t = now - h.t0;
            if (t >= 500) {
              h.status = "idle";
              nextFrame = "MoleFirstHole-0";
            } else {
              nextFrame = t < 400 ? `FallingMoleFirst-${Math.min(4, Math.floor(t / 100))}` : "MoleFirstHole-0";
            }
          }
          if (nextFrame !== h.frame) {
            h.frame = nextFrame;
            if (h.img) h.img.src = kidsImg(nextFrame);
          }
          if (h.box) h.box.dataset.status = h.status;
        }
      }

      // Молоток: кадры 2 → 1 → 3 → 1 → 2 по 50 мс, затем исчезает.
      if (hammersRef.current.length > 0) {
        let changed = false;
        for (const hm of hammersRef.current) {
          const t = now - hm.t0;
          const frames = [2, 1, 3, 1, 2];
          const idx = Math.min(frames.length - 1, Math.floor(t / 50));
          const src = kidsImg(`mole_sledgehammer${frames[idx]}`);
          if (hm.el && hm.el.getAttribute("src") !== src) hm.el.setAttribute("src", src);
          if (t > 340) changed = true;
        }
        if (changed) {
          hammersRef.current = hammersRef.current.filter((hm) => now - hm.t0 <= 340);
          setHammers([...hammersRef.current]);
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const audioApi = audioRef.current;
    return () => {
      audioApi.stopAll();
    };
  }, []);

  const onDown = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current !== "playing") return;
    e.preventDefault();
    const cssY = p.y;
    const half = HOLE_W / 2;
    let hit = false;
    for (const h of holesRef.current) {
      if (!h.canHit) continue;
      const hy = KL_H - h.y;
      if (Math.abs(p.x - h.x) <= half && Math.abs(cssY - hy) <= half) {
        h.canHit = false;
        h.status = "hitBit";
        h.t0 = performance.now();
        hit = true;
        break;
      }
    }
    if (!hit) {
      // Промах: всё равно показываем удар молотком, как в оригинале.
      audio.playSfx("moleHit2", 0.5);
    } else {
      audio.playSfx("moleHit");
      const next = scoreRef.current + 1;
      scoreRef.current = next;
      setScore(next);
      kidsSetBest("moles", next);
    }
    const hm: Hammer = { id: nextHammerIdRef.current++, x: p.x, y: p.y, t0: performance.now(), el: null };
    hammersRef.current = [...hammersRef.current, hm];
    setHammers([...hammersRef.current]);
  };

  const half = HOLE_W / 2;
  const displayBest = Math.max(best.moles, scoreRef.current);

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <KidsScaledStage testId="moles-stage" maxWidth={430} className="mt-4" bg="#98dff5" onDown={onDown}>
        {/* Облака */}
        {[
          { name: "smartClowd", w: 129, h: 51.5, top: 667 - 627 - 25.75, dur: 8, delay: 0 },
          { name: "smartClowd2", w: 172, h: 68.6, top: 667 - 580 - 34.3, dur: 12, delay: -4 },
          { name: "smartClowd3", w: 172, h: 68.6, top: 667 - 527 - 34.3, dur: 14, delay: -8 },
          { name: "smartClowd", w: 205, h: 82, top: 667 - 467 - 41, dur: 16, delay: -11 },
        ].map((c, i) => (
          <img
            key={i}
            src={kidsImg(c.name)}
            alt=""
            draggable={false}
            className="pointer-events-none absolute select-none opacity-90"
            style={{ left: -160, top: c.top, width: c.w, height: c.h, animation: `kids-cloud ${c.dur}s linear ${c.delay}s infinite`, zIndex: 1 }}
          />
        ))}

        {/* Трава и ферма */}
        <img src={kidsImg("mole_grass")} alt="" draggable={false} className="pointer-events-none absolute left-0 select-none" style={{ top: KL_H - KL_H * 0.21 - 250, width: KL_W, height: 500, zIndex: 2 }} />
        {/* Домик */}
        <img src={kidsImg("mole_house")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.2 - KL_W * 0.2, top: KL_H - KL_H * 0.58 - 75, width: 150, height: 150, zIndex: 3 }} />
        {/* Забор */}
        <img src={kidsImg("mole_fence")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.5 - KL_W * 0.3, top: KL_H - KL_H * 0.57 - 112.5, width: 225, height: 225, zIndex: 3 }} />
        {/* Мельница */}
        <div className="pointer-events-none absolute" style={{ left: KL_W * 0.8 - 60, top: KL_H - KL_H * 0.6 - 75, width: 120, height: 150, zIndex: 4 }}>
          <img src={kidsImg("mole_mill1")} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
          <img src={kidsImg("mole_mill2")} alt="" draggable={false} className="absolute h-[150px] w-[150px] max-w-none object-contain" style={{ left: -15, top: 7.5, animation: "kids-spin 10s linear infinite" }} />
        </div>
        {/* Овечка */}
        <img src={kidsImg("mole_sheep1")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.18 - 46.9, top: KL_H - KL_H * 0.48 - 46.9, width: 93.75, height: 93.75, zIndex: 4 }} />

        {/* Морковки внизу */}
        {Array.from({ length: 10 }, (_, i) => {
          if (i >= carrotsLeft) return null;
          return (
            <img
              key={i}
              src={kidsImg("moleCarrot")}
              alt=""
              draggable={false}
              data-testid="moles-carrot"
              className="pointer-events-none absolute select-none"
              style={{ left: KL_W * 0.05 * (i + 1) - CARROT_SIZE / 2, top: KL_H - KL_H * 0.04 - CARROT_SIZE, width: CARROT_SIZE, height: CARROT_SIZE, zIndex: 6 }}
            />
          );
        })}

        {/* Норки и кроты */}
        {holesRef.current.map((h) => (
          <div
            key={h.id}
            ref={(el) => {
              h.box = el;
            }}
            data-testid={`mole-hole-${h.id}`}
            data-status="idle"
            className="absolute"
            style={{ left: h.x - half, top: KL_H - h.y - half, width: HOLE_W, height: HOLE_W, zIndex: 5 }}
          >
            <img src={kidsImg("MoleFirstHole-0")} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
            <img
              ref={(el) => {
                h.img = el;
              }}
              src={kidsImg("MoleFirstHole-0")}
              alt=""
              draggable={false}
              className="pointer-events-none absolute inset-0 h-full w-full object-contain"
            />
          </div>
        ))}

        {/* Молотки */}
        {hammers.map((hm) => (
          <img
            key={hm.id}
            ref={(el) => {
              hm.el = el;
            }}
            src={kidsImg("mole_sledgehammer2")}
            alt=""
            draggable={false}
            className="pointer-events-none absolute max-w-none select-none drop-shadow-lg"
            style={{ left: hm.x + HAMMER_W / 4 - HAMMER_W / 2, top: hm.y - HAMMER_H + HAMMER_H / 4, width: HAMMER_W, height: HAMMER_H, zIndex: 20 }}
          />
        ))}

        {/* Счёт */}
        {phase === "playing" && (
          <div className="pointer-events-none absolute left-3 top-3 z-30 flex flex-col items-start gap-1">
            <span className="rounded-full bg-white/80 px-4 py-1 text-[24px] font-bold text-neutral-900 shadow-sm" style={{ fontFamily: '"Chalkduster", "Chalkboard SE", cursive' }} data-testid="moles-score">
              Кроты: {score}
            </span>
            <span className="rounded-full bg-white/60 px-3 py-0.5 text-[16px] font-semibold text-neutral-700" style={{ fontFamily: '"Chalkduster", "Chalkboard SE", cursive' }}>
              Рекорд: {displayBest}
            </span>
          </div>
        )}

        {/* Стартовое окно */}
        {phase === "ready" && (
          <div className="absolute left-0 top-0 z-40" style={{ width: 375, height: 513 }} data-testid="moles-start">
            <img src={kidsImg("moleStartWindow")} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill" />
            {/* Координаты табличек измерены по картинке: верхняя 29.6–69.7% × 67.6–76.2% */}
            <button
              type="button"
              data-testid="moles-play"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={startGame}
              className="absolute flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-black transition-transform hover:scale-105 active:scale-95"
              style={{ left: "29.6%", top: "67.6%", width: "40.1%", height: "8.6%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 33, fontWeight: 700, lineHeight: 1 }}
            >
              Играть
            </button>
            <div className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap text-center text-black" style={{ left: "27.9%", top: "86.4%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 20, fontWeight: 700 }}>
              Лучший: {best.moles}
            </div>
            <div className="pointer-events-none absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center whitespace-nowrap text-center text-black" style={{ left: "74.6%", top: "86.4%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 20, fontWeight: 700 }}>
              Результат: {score}
            </div>
            <button
              type="button"
              aria-label="Закрыть игру"
              data-testid="moles-close"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={backToStart}
              className="hidden"
            />
          </div>
        )}
      </KidsScaledStage>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Бейте молотком кротов, которые вылезают из норок. Если крот спрячется сам — он утащит одну морковку. Чем больше попаданий, тем быстрее вылезают кроты!
      </p>
    </KidsShell>
  );
}
