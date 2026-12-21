/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsShell } from "@/components/kids/KidsShell";
import { KL_H, KL_W, KidsScaledStage, kidsImg, type LogicalPoint } from "@/components/kids/games/KidsStage";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const COLS = 5;
const ROWS = 6;
const GAP = 6;
const PAD_X = 16;
const TOP = 86;
const LETTER_SIZE = (KL_W - PAD_X * 2 - GAP * (COLS - 1)) / COLS;
const BOARD_H = ROWS * LETTER_SIZE + (ROWS - 1) * GAP;
const FLOOR_Y = TOP + BOARD_H + 6;
const GRAVITY = 1500;

type LetterState = {
  ch: string;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  locked: boolean;
  dragging: boolean;
  el: HTMLImageElement | null;
};

function buildLetters(): LetterState[] {
  return ALPHABET.map((ch, i) => {
    const col = i % COLS;
    const row = Math.floor(i / COLS);
    const homeX = PAD_X + LETTER_SIZE / 2 + col * (LETTER_SIZE + GAP);
    const homeY = TOP + LETTER_SIZE / 2 + row * (LETTER_SIZE + GAP);
    return { ch, homeX, homeY, x: homeX, y: homeY, vx: 0, vy: 0, locked: false, dragging: false, el: null };
  });
}

function applyLetter(l: LetterState, lifted = false) {
  const el = l.el;
  if (!el) return;
  el.style.transform = `translate(${l.x - LETTER_SIZE / 2}px, ${l.y - LETTER_SIZE / 2}px)${lifted ? " scale(1.1)" : ""}`;
  el.style.zIndex = l.locked ? "30" : lifted ? "25" : "10";
  el.dataset.locked = l.locked ? "true" : "false";
}

export default function KidsLettersGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const lettersRef = useRef<LetterState[]>(buildLetters());
  const [phase, setPhase] = useState<"idle" | "countdown" | "falling" | "won">("idle");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [count, setCount] = useState(3);
  const [remaining, setRemaining] = useState(26);
  const timersRef = useRef<number[]>([]);
  const activeRef = useRef<{ letter: LetterState; pointerId: number; offX: number; offY: number } | null>(null);
  const audioRef = useRef(audio);
  audioRef.current = audio;

  const clearTimers = () => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  };

  const resetToIdle = () => {
    clearTimers();
    activeRef.current = null;
    const fresh = buildLetters();
    lettersRef.current.forEach((old, i) => {
      // Переиспользуем уже смонтированные DOM-элементы (React не перемонтирует img).
      const el = old.el;
      Object.assign(old, fresh[i]);
      old.el = el;
      applyLetter(old);
    });
    setRemaining(26);
    setCount(3);
    setPhase("idle");
  };

  const startCountdown = () => {
    if (phaseRef.current !== "idle") return;
    setPhase("countdown");
    setCount(3);
    audio.playSfx("countdown");
    const schedule = (ms: number, fn: () => void) => {
      const id = window.setTimeout(() => {
        timersRef.current = timersRef.current.filter((t) => t !== id);
        fn();
      }, ms);
      timersRef.current.push(id);
    };
    schedule(650, () => {
      setCount(2);
      audio.playSfx("countdown");
    });
    schedule(1300, () => {
      setCount(1);
      audio.playSfx("countdown");
    });
    schedule(1950, () => {
      // Буквы теряют опору и падают.
      for (const l of lettersRef.current) {
        l.vx = (Math.random() - 0.5) * 170;
        l.vy = (Math.random() - 0.5) * 80;
        l.vy = Math.min(l.vy, 0);
      }
      setPhase("falling");
      audio.playSfx("lettersFall", 0.7);
    });
  };

  // Физика падения букв.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.034, Math.max(0, (now - last) / 1000));
      last = now;
      if (phaseRef.current === "falling") {
        for (const l of lettersRef.current) {
          if (l.locked || l.dragging) continue;
          l.vy += GRAVITY * dt;
          l.x += l.vx * dt;
          l.y += l.vy * dt;
          const half = LETTER_SIZE / 2;
          if (l.x < half) {
            l.x = half;
            l.vx = Math.abs(l.vx) * 0.5;
          } else if (l.x > KL_W - half) {
            l.x = KL_W - half;
            l.vx = -Math.abs(l.vx) * 0.5;
          }
          const floor = FLOOR_Y - half;
          if (l.y > floor) {
            l.y = floor;
            if (l.vy > 140) {
              l.vy = -l.vy * 0.42;
            } else {
              l.vy = 0;
            }
            l.vx *= Math.exp(-2.4 * dt);
            if (Math.abs(l.vx) < 4) l.vx = 0;
          }
          if (l.y < half) {
            l.y = half;
            l.vy = Math.abs(l.vy) * 0.4;
          }
          applyLetter(l);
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
      clearTimers();
      audioApi.stopAll();
    };
  }, []);

  const onDown = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current === "idle") {
      e.preventDefault();
      startCountdown();
      return;
    }
    if (phaseRef.current !== "falling") return;
    const list = lettersRef.current;
    for (let i = list.length - 1; i >= 0; i -= 1) {
      const l = list[i];
      if (l.locked) continue;
      if (Math.abs(p.x - l.x) <= LETTER_SIZE / 2 && Math.abs(p.y - l.y) <= LETTER_SIZE / 2) {
        e.preventDefault();
        l.dragging = true;
        activeRef.current = { letter: l, pointerId: e.pointerId, offX: p.x - l.x, offY: p.y - l.y };
        applyLetter(l, true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // ignore
        }
        return;
      }
    }
  };

  const onMove = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    const act = activeRef.current;
    if (!act || act.pointerId !== e.pointerId) return;
    const l = act.letter;
    const half = LETTER_SIZE / 2;
    // Немного «магнита» к своему месту, чтобы ребёнку было легче попасть.
    let nx = p.x - act.offX;
    let ny = p.y - act.offY;
    const nearHome = Math.hypot(nx - l.homeX, ny - l.homeY) < LETTER_SIZE * 0.55;
    if (nearHome) {
      nx = nx + (l.homeX - nx) * 0.35;
      ny = ny + (l.homeY - ny) * 0.35;
    }
    l.x = Math.max(half, Math.min(KL_W - half, nx));
    l.y = Math.max(half, Math.min(FLOOR_Y - half, ny));
    applyLetter(l, true);
  };

  const onUp = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    const act = activeRef.current;
    if (!act || act.pointerId !== e.pointerId) return;
    activeRef.current = null;
    const l = act.letter;
    l.dragging = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
    const nearHome = Math.hypot(p.x - l.homeX, p.y - l.homeY) < LETTER_SIZE * 0.78;
    if (nearHome) {
      l.x = l.homeX;
      l.y = l.homeY;
      l.vx = 0;
      l.vy = 0;
      l.locked = true;
      applyLetter(l);
      audio.playSfx("letterSnap");
      const left = lettersRef.current.filter((x) => !x.locked).length;
      setRemaining(left);
      if (left === 0) {
        window.setTimeout(() => {
          setPhase("won");
          audio.playSfx("ding");
        }, 250);
      }
    } else {
      l.vx = 0;
      l.vy = 0;
      applyLetter(l);
    }
  };

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <KidsScaledStage
        testId="letters-stage"
        maxWidth={430}
        className="mt-4 cursor-pointer"
        bg="#ffffff"
        onDown={onDown}
        onMove={onMove}
        onUp={onUp}
      >
        {/* Подсказка сверху */}
        <div className="pointer-events-none absolute left-0 right-0 top-[18px] z-40 text-center">
          {phase === "falling" && (
            <span className="rounded-full bg-sky-100 px-4 py-1.5 text-[22px] font-bold text-sky-800" style={{ fontFamily: '"Marker Felt", "Chalkboard SE", cursive' }}>
              Осталось букв: {remaining}
            </span>
          )}
        </div>

        {/* Серые места для букв */}
        {lettersRef.current.map((l) => (
          <div
            key={`home-${l.ch}`}
            data-testid={`letter-home-${l.ch}`}
            className="pointer-events-none absolute rounded-2xl bg-neutral-300 shadow-inner"
            style={{ left: l.homeX - LETTER_SIZE / 2, top: l.homeY - LETTER_SIZE / 2, width: LETTER_SIZE, height: LETTER_SIZE }}
          />
        ))}

        {/* Буквы */}
        {lettersRef.current.map((l) => (
          <img
            key={l.ch}
            ref={(el) => {
              l.el = el;
              if (el) applyLetter(l);
            }}
            src={kidsImg(`${l.ch}-min`)}
            alt={l.ch}
            draggable={false}
            data-testid={`letter-${l.ch}`}
            className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain drop-shadow-md will-change-transform"
            style={{ width: LETTER_SIZE, height: LETTER_SIZE }}
          />
        ))}

        {/* Стартовая подсказка */}
        {phase === "idle" && (
          <div className="absolute inset-0 z-40 flex items-center justify-center bg-white/55 p-6 backdrop-blur-[1px]">
            <div className="rounded-[28px] border border-black/5 bg-white px-6 py-6 text-center shadow-xl">
              <p className="text-[30px] font-bold leading-tight text-neutral-900" style={{ fontFamily: '"Marker Felt", "Chalkboard SE", cursive' }}>
                Падение букв
              </p>
              <p className="mt-2 max-w-[270px] text-[20px] leading-snug text-neutral-500">
                Нажмите в любом месте — буквы упадут. Верните каждую букву на её серое место.
              </p>
              <p className="mt-4 inline-block animate-pulse rounded-full bg-sky-500 px-5 py-2 text-[20px] font-bold text-white">Нажмите, чтобы начать</p>
            </div>
          </div>
        )}

        {/* Обратный отсчёт */}
        {phase === "countdown" && (
          <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center">
            <span
              key={count}
              className="animate-[kids-pop_0.35s_ease-out] text-[170px] font-black leading-none text-blue-600"
              style={{ fontFamily: '"Marker Felt", "Chalkboard SE", cursive', textShadow: "0 6px 0 rgba(255,255,255,0.9)" }}
              data-testid="letters-countdown"
            >
              {count}
            </span>
          </div>
        )}

        {/* Победа */}
        {phase === "won" && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 p-6 backdrop-blur-[2px]">
            <div className="rounded-[28px] bg-white px-6 py-6 text-center shadow-2xl" data-testid="letters-won">
              <div className="text-[52px] leading-none">🎉</div>
              <p className="mt-2 text-[32px] font-bold text-emerald-600" style={{ fontFamily: '"Marker Felt", "Chalkboard SE", cursive' }}>
                Молодец!
              </p>
              <p className="mt-1 text-[20px] text-neutral-600">Все 26 букв на своих местах.</p>
              <button
                type="button"
                data-testid="letters-again"
                onPointerDown={(e) => e.stopPropagation()}
                onClick={(e) => {
                  e.stopPropagation();
                  resetToIdle();
                }}
                className="mt-4 rounded-full bg-emerald-600 px-6 py-2.5 text-[20px] font-bold text-white shadow transition-transform hover:scale-105 active:scale-95"
              >
                Ещё раз
              </button>
            </div>
          </div>
        )}
        <div className="pointer-events-none absolute bg-gradient-to-t from-amber-100 to-transparent" style={{ left: 0, right: 0, top: FLOOR_Y, bottom: 0, zIndex: 1 }} />
      </KidsScaledStage>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Нажмите, чтобы начать: буквы упадут и перемешаются. Перетаскивайте каждую букву на её серое место — когда все 26 букв встанут на место, вы победите.
      </p>
      <span className="sr-only">{KL_H}</span>
    </KidsShell>
  );
}
