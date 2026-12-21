/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { kidsSetBest, useKidsStore } from "@/lib/kidsStore";
import { KidsShell } from "@/components/kids/KidsShell";
import { KL_H, KL_W, KidsScaledStage, kidsImg, type LogicalPoint } from "@/components/kids/games/KidsStage";

const HEDGE_SIZE = KL_W * 0.3;
const ITEM_SIZE = KL_W * 0.1;
const ROUND_SECONDS = 120;
const FALL_SPEED = (KL_H + KL_H * 0.1) / 5; // как в оригинале: 5 секунд до низа
const AREA_BOTTOM = KL_H - KL_H * 0.21 - KL_W * 0.5; // верх квадрата, где бегает ёжик (css y ≈ 339)
// Для падающих яблок и ягод используем PNG с прозрачным фоном (как в оригинале).
const APPLE_IMAGES = ["moleCarrot", "alpha-apple3-min", "alpha-berry1-min", "alpha-berry2-min"];

type FallKind = "apple" | "slow" | "fast";
type FallItem = { id: number; kind: FallKind; image: string; x: number; y: number; el: HTMLImageElement | null; dead: boolean };
type HedgeState = "Normal" | "Slow" | "Fast";

const FPS: Record<HedgeState, number> = { Normal: 7.5, Slow: 3.75, Fast: 15 };
const FRAMES: Record<HedgeState, string[]> = {
  Normal: [1, 2, 3, 4, 5, 6].map((i) => `HedgehogRun-${i}Normal`),
  Slow: [1, 2, 3, 4, 5, 6, 7].map((i) => `HedgehogRun-${i}Slow`),
  Fast: [1, 2, 3, 4, 5, 6, 7].map((i) => `HedgehogRun-${i}Fast`),
};

export default function KidsCatchGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const { best } = useKidsStore();
  const [phase, setPhase] = useState<"ready" | "playing">("ready");
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const [score, setScore] = useState(0);
  const [lastResult, setLastResult] = useState(0);
  const scoreRef = useRef(0);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const [items, setItems] = useState<FallItem[]>([]);
  const itemsRef = useRef<FallItem[]>([]);
  const nextItemIdRef = useRef(1);
  const spawnAccRef = useRef(0);
  const timerAccRef = useRef(0);
  const hedgeRef = useRef({
    x: KL_W * 0.5,
    y: KL_H * 0.1,
    targetX: KL_W * 0.5,
    targetY: KL_H * 0.1,
    mult: 1,
    state: "Normal" as HedgeState,
    frameTime: 0,
    frameIdx: 0,
  });
  const hedgeElRef = useRef<HTMLImageElement>(null);
  const sheepElRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef(audio);
  audioRef.current = audio;

  const setHedgeState = (mult: number) => {
    const h = hedgeRef.current;
    h.mult = mult;
    const next: HedgeState = mult < 1 ? "Fast" : mult > 1 ? "Slow" : "Normal";
    if (next !== h.state) {
      h.state = next;
      h.frameIdx = 0;
      h.frameTime = 0;
      if (hedgeElRef.current) hedgeElRef.current.setAttribute("src", kidsImg(FRAMES[next][0]));
    }
  };

  const startGame = () => {
    const h = hedgeRef.current;
    h.x = KL_W * 0.5;
    h.y = KL_H * 0.1;
    h.targetX = h.x;
    h.targetY = h.y;
    h.mult = 1;
    h.state = "Normal";
    h.frameTime = 0;
    h.frameIdx = 0;
    if (hedgeElRef.current) hedgeElRef.current.setAttribute("src", kidsImg(FRAMES.Normal[0]));
    itemsRef.current = [];
    setItems([]);
    scoreRef.current = 0;
    setScore(0);
    setSecondsLeft(ROUND_SECONDS);
    timerAccRef.current = 0;
    spawnAccRef.current = 0;
    setPhase("playing");
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let clock = 0;
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      clock += dt;

      // Овечка: 6 секунд sheep1, 1 секунда sheep2.
      if (sheepElRef.current) {
        const src = kidsImg(Math.floor(clock) % 7 === 6 ? "mole_sheep2" : "mole_sheep1");
        if (sheepElRef.current.getAttribute("src") !== src) sheepElRef.current.setAttribute("src", src);
      }

      const h = hedgeRef.current;
      // Движение ёжика к цели.
      const dx = h.targetX - h.x;
      const dy = h.targetY - h.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1) {
        const speed = 200 / h.mult; // логических пикселей в секунду
        const stepLen = Math.min(dist, speed * dt);
        h.x += (dx / dist) * stepLen;
        h.y += (dy / dist) * stepLen;
      }
      // Анимация бега.
      const frames = FRAMES[h.state];
      h.frameTime += dt;
      const idx = Math.floor(h.frameTime * FPS[h.state]) % frames.length;
      if (idx !== h.frameIdx) {
        h.frameIdx = idx;
        if (hedgeElRef.current) hedgeElRef.current.setAttribute("src", kidsImg(frames[idx]));
      }
      const hedgeEl = hedgeElRef.current;
      if (hedgeEl) {
        const sx = h.targetX > h.x + 0.5 ? -1 : 1;
        hedgeEl.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${KL_H - h.y - HEDGE_SIZE / 2}px) scaleX(${sx})`;
      }

      if (phaseRef.current === "playing") {
        // Таймер 120 секунд.
        timerAccRef.current += dt;
        if (timerAccRef.current >= 1) {
          timerAccRef.current -= 1;
          setSecondsLeft((prev) => {
            const next = Math.max(0, prev - 1);
            if (next === 0) {
              phaseRef.current = "ready";
              setPhase("ready");
              setLastResult(scoreRef.current);
              kidsSetBest("catchApple", scoreRef.current);
            }
            return next;
          });
        }

        // Падающие яблоки, ягоды, сыр и молния (5 штук в секунду).
        spawnAccRef.current += dt;
        while (spawnAccRef.current >= 0.2) {
          spawnAccRef.current -= 0.2;
          const rand = Math.floor(Math.random() * 100);
          let image = APPLE_IMAGES[rand % APPLE_IMAGES.length];
          let kind: FallKind = "apple";
          if (rand % 20 === 0) {
            image = "alpha-cheese1-min";
            kind = "slow";
          }
          if (rand % 21 === 0) {
            image = "fast";
            kind = "fast";
          }
          const x = KL_W * (0.03 + Math.random() * 0.93);
          const it: FallItem = { id: nextItemIdRef.current++, kind, image, x, y: KL_H + ITEM_SIZE / 2, el: null, dead: false };
          itemsRef.current.push(it);
          setItems([...itemsRef.current]);
        }

        // Падение и поимка.
        let removed = false;
        for (const it of itemsRef.current) {
          if (it.dead) continue;
          it.y -= FALL_SPEED * dt;
          const ex = it.x - h.x;
          const ey = it.y - h.y;
          if (Math.hypot(ex, ey) < HEDGE_SIZE * 0.36 + ITEM_SIZE * 0.42) {
            it.dead = true;
            removed = true;
            if (it.kind === "apple") {
              const next = scoreRef.current + 1;
              scoreRef.current = next;
              setScore(next);
              audioRef.current.playSfx("ding", 0.3);
            } else if (it.kind === "slow") {
              setHedgeState(h.state === "Fast" ? 1 : 2.5);
              audioRef.current.playSfx("no", 0.35);
            } else {
              setHedgeState(h.state === "Slow" ? 1 : 0.6);
              audioRef.current.playSfx("yes", 0.35);
            }
            continue;
          }
          if (it.y < -ITEM_SIZE) {
            it.dead = true;
            removed = true;
            continue;
          }
          if (it.el) {
            it.el.style.transform = `translate(${it.x - ITEM_SIZE / 2}px, ${KL_H - it.y - ITEM_SIZE / 2}px)`;
          }
        }
        if (removed) {
          itemsRef.current = itemsRef.current.filter((it) => !it.dead);
          setItems([...itemsRef.current]);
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

  const moveHedgehog = (p: LogicalPoint) => {
    if (phaseRef.current !== "playing") return;
    if (p.y < AREA_BOTTOM) return;
    const h = hedgeRef.current;
    h.targetX = Math.max(36, Math.min(KL_W - 36, p.x));
    h.targetY = Math.max(44, Math.min(KL_H * 0.48, KL_H - p.y));
  };

  const onDown = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current !== "playing") return;
    if (p.y < AREA_BOTTOM) return;
    e.preventDefault();
    moveHedgehog(p);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const showResult = lastResult;

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <KidsScaledStage testId="catch-stage" maxWidth={430} className="mt-4" bg="#98dff5" onDown={onDown} onMove={(p) => moveHedgehog(p)}>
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

        <img src={kidsImg("mole_grass")} alt="" draggable={false} className="pointer-events-none absolute left-0 select-none" style={{ top: KL_H - KL_H * 0.21 - 250, width: KL_W, height: 500, zIndex: 2 }} />
        <img src={kidsImg("mole_house")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.2 - 75, top: KL_H - KL_H * 0.58 - 75, width: 150, height: 150, zIndex: 3 }} />
        <img src={kidsImg("mole_fence")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.5 - 112.5, top: KL_H - KL_H * 0.57 - 112.5, width: 225, height: 225, zIndex: 3 }} />
        <div className="pointer-events-none absolute" style={{ left: KL_W * 0.8 - 60, top: KL_H - KL_H * 0.6 - 75, width: 120, height: 150, zIndex: 4 }}>
          <img src={kidsImg("mole_mill1")} alt="" draggable={false} className="absolute inset-0 h-full w-full object-contain" />
          <img src={kidsImg("mole_mill2")} alt="" draggable={false} className="absolute h-[150px] w-[150px] max-w-none object-contain" style={{ left: -15, top: 7.5, animation: "kids-spin 10s linear infinite" }} />
        </div>
        <img ref={sheepElRef} src={kidsImg("mole_sheep1")} alt="" draggable={false} className="pointer-events-none absolute select-none" style={{ left: KL_W * 0.18 - 46.9, top: KL_H - KL_H * 0.48 - 46.9, width: 93.75, height: 93.75, zIndex: 4 }} />

        {/* Падающие яблоки и бонусы */}
        {items.map((it) => (
          <img
            key={it.id}
            ref={(el) => {
              it.el = el;
            }}
            src={kidsImg(it.image)}
            alt=""
            draggable={false}
            data-testid={`catch-item-${it.kind}`}
            className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain drop-shadow-md"
            style={{ width: ITEM_SIZE, height: ITEM_SIZE, zIndex: 6, transform: `translate(${it.x - ITEM_SIZE / 2}px, ${KL_H - it.y - ITEM_SIZE / 2}px)` }}
          />
        ))}

        {/* Ёжик */}
        <img
          ref={hedgeElRef}
          src={kidsImg("HedgehogRun-1Normal")}
          alt="Ёжик"
          data-testid="hedgehog"
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain drop-shadow-md"
          style={{ width: HEDGE_SIZE, height: HEDGE_SIZE, zIndex: 8, transform: `translate(${KL_W * 0.5 - HEDGE_SIZE / 2}px, ${KL_H - KL_H * 0.1 - HEDGE_SIZE / 2}px)` }}
        />

        {/* Счёт и таймер */}
        {phase === "playing" && (
          <>
            <div className="pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 text-center" style={{ top: 14, fontFamily: '"Chalkduster", "Chalkboard SE", cursive', fontSize: 30, fontWeight: 700, color: secondsLeft <= 10 ? "#b91c1c" : "#111827", textShadow: "0 2px 0 rgba(255,255,255,0.8)" }} data-testid="catch-timer">
              {secondsLeft}
            </div>
            <div className="pointer-events-none absolute z-30" style={{ left: KL_W * 0.7 - 18.75, top: KL_H - KL_H * 0.94 - 18.75, width: 37.5, height: 37.5 }}>
              <img src={kidsImg("cherry3-min")} alt="" draggable={false} className="h-full w-full object-contain" />
            </div>
            <div className="pointer-events-none absolute z-30 text-black" style={{ left: KL_W * 0.7 + 24, top: KL_H - KL_H * 0.94 - 14, fontFamily: '"Chalkduster", "Chalkboard SE", cursive', fontSize: 28, fontWeight: 700 }} data-testid="catch-score">
              {score}
            </div>
          </>
        )}

        {/* Стартовое окно */}
        {phase === "ready" && (
          <div className="absolute z-40" style={{ left: 0, top: 146, width: 375, height: 375 }} data-testid="catch-start">
            <img src={kidsImg("hedgehogStartImage")} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill" />
            {/* Координаты табличек измерены по картинке: 13.6–55.5% × 22.4–31.9%, 42.9–52.4%, 63.6–73.1% */}
            <button
              type="button"
              data-testid="catch-play"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={startGame}
              className="absolute flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-black transition-transform hover:scale-105 active:scale-95"
              style={{ left: "13.6%", top: "22.4%", width: "41.9%", height: "9.5%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 33, fontWeight: 700, lineHeight: 1 }}
            >
              Играть
            </button>
            <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-black" style={{ left: "34.5%", top: "47.6%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 20, fontWeight: 700 }}>
              Лучший: {best.catchApple}
            </div>
            <div className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-black" style={{ left: "32%", top: "68.3%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 19, fontWeight: 700 }}>
              Результат: {showResult}
            </div>
          </div>
        )}
      </KidsScaledStage>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Водите пальцем или мышью по нижней части поля — ёжик бежит за пальцем и собирает яблоки, ягоды и морковки 2 минуты. Сыр («slow») замедляет ёжика, молния («fast») — ускоряет.
      </p>
    </KidsShell>
  );
}
