/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { kidsSetBest, useKidsStore } from "@/lib/kidsStore";
import { KidsShell } from "@/components/kids/KidsShell";
import { KL_H, KL_W, KidsScaledStage, kidsImg, type LogicalPoint } from "@/components/kids/games/KidsStage";

// Порт игры «Бегущий ёжик» (CatGoUPGameScene из EnglishForChildren 3.75):
// ёжик бежит по траве за пальцем/мышью, собирает монеты, уворачивается от стен и луж. Раунд — 2 минуты.

const HEDGE_SIZE = KL_W * 0.3;
const HEDGE_R = HEDGE_SIZE / 3;
const ROUND_SECONDS = 120;
const SCROLL_SPEED = (KL_H * 3) / 10; // объекты и трава проходят 300h за 10 секунд
const HEDGE_SPEED = 200 / 0.6; // как в оригинале: duration = расстояние * 0.6 / 200
const SPAWN_Y = -KL_H * 0.5; // y = h[150] в системе координат снизу
const START_Y = -KL_H * 0.2; // y = h[120] для лент «старт» и «финиш»
const GRASS_TOP = -KL_H * 3;
const GRASS_TRAVEL = KL_H * 3;
const WALL_W = KL_W * 0.4;
const WALL_H = KL_H * 0.2;
const POOL_SIZE = KL_W * 0.3;
const COIN_SIZE = KL_W * 0.1;
const BANNER_W = KL_W * 0.8;
const BANNER_H = KL_H * 0.4;

const RUN_FRAMES = Array.from({ length: 13 }, (_, i) => `run_${String(i + 1).padStart(5, "0")}`);
const FALL_FRAMES = Array.from({ length: 19 }, (_, i) => `fall_${String(i + 1).padStart(5, "0")}`);
const HIT_FRAMES_A = Array.from({ length: 22 }, (_, i) => `hit_${String(i + 2).padStart(5, "0")}`);
const HIT_FRAMES_B = Array.from({ length: 13 }, (_, i) => `hit_${String(i + 24).padStart(5, "0")}`);
const COIN_FRAMES = Array.from({ length: 8 }, (_, i) => `coin0${i + 1}`);
const WALL_IMAGES = ["wall3", "wall4"];
const POOL_IMAGES = ["pool1", "pool2", "pool3", "pool4"];

const PRELOAD_IMAGES: string[] = [
  ...RUN_FRAMES,
  ...FALL_FRAMES,
  ...HIT_FRAMES_A,
  ...HIT_FRAMES_B,
  ...COIN_FRAMES,
  ...WALL_IMAGES,
  ...POOL_IMAGES,
  "catRunningGrass",
  "start",
  "finish",
];

const HIT_FRAME_A_TIME = 2 / 60;
const HIT_FRAME_B_TIME = 4 / 60;
const FALL_FRAME_TIME = 2 / 60;
const RUN_FRAME_TIME = 4 / 60;
const COIN_FRAME_TIME = 4 / 60;

type ObjKind = "wall" | "pool" | "coin" | "start" | "finish";
type GameObj = {
  id: number;
  kind: ObjKind;
  image: string;
  /** Центр в CSS-координатах сцены (0,0 — левый верхний угол, y вниз). */
  x: number;
  y: number;
  w: number;
  h: number;
  dead: boolean;
  el: HTMLImageElement | null;
  frameIdx: number;
  frameTime: number;
};
type Phase = "ready" | "playing" | "over";
type DieKind = "hit" | "fall" | "time";

export default function KidsRunnerGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const { best } = useKidsStore();
  const [phase, setPhase] = useState<Phase>("ready");
  const phaseRef = useRef<Phase>(phase);
  phaseRef.current = phase;
  const [score, setScore] = useState(0);
  const scoreRef = useRef(0);
  const [lastResult, setLastResult] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(ROUND_SECONDS);
  const secondsLeftRef = useRef(ROUND_SECONDS);
  const [objects, setObjects] = useState<GameObj[]>([]);
  const objectsRef = useRef<GameObj[]>([]);
  const nextIdRef = useRef(1);
  const dieRef = useRef<{ kind: DieKind; elapsed: number } | null>(null);
  const overTimerRef = useRef<number | null>(null);
  const bestRef = useRef(best.runner);
  bestRef.current = best.runner;
  const hedgeRef = useRef({
    x: KL_W * 0.5,
    y: KL_H * 0.9,
    targetX: KL_W * 0.5,
    targetY: KL_H * 0.9,
    frameIdx: 0,
    frameTime: 0,
  });
  const hedgeElRef = useRef<HTMLImageElement>(null);
  const grassElRef = useRef<HTMLDivElement>(null);
  const hudCoinElRef = useRef<HTMLImageElement>(null);
  const audioRef = useRef(audio);
  audioRef.current = audio;
  const preloadedRef = useRef<HTMLImageElement[]>([]);

  // Заранее загружаем и декодируем все кадры анимаций, чтобы на медленной сети
  // ёжик и монеты не «застревали» на первом кадре при быстрой смене src.
  useEffect(() => {
    const images = PRELOAD_IMAGES.map((name) => {
      const image = new Image();
      image.src = kidsImg(name);
      return image;
    });
    preloadedRef.current = images;
    for (const image of images) {
      if (typeof image.decode === "function") void image.decode().catch(() => {});
    }
  }, []);

  const syncObjects = () => {
    setObjects([...objectsRef.current]);
  };

  const placeObj = (o: GameObj) => {
    if (o.el) {
      o.el.style.transform = `translate(${o.x - o.w / 2}px, ${o.y - o.h / 2}px)`;
    }
  };

  const spawnBanner = (kind: "start" | "finish") => {
    const o: GameObj = {
      id: nextIdRef.current++,
      kind,
      image: kind,
      x: KL_W * 0.5,
      y: START_Y,
      w: BANNER_W,
      h: BANNER_H,
      dead: false,
      el: null,
      frameIdx: 0,
      frameTime: 0,
    };
    objectsRef.current.push(o);
  };

  const spawnWave = () => {
    const rand = Math.floor(Math.random() * 100);
    const objs = objectsRef.current;
    if (rand < 20) {
      // Стена: 20% волн.
      const x = KL_W * (0.15 + Math.random() * 0.69);
      objs.push({
        id: nextIdRef.current++,
        kind: "wall",
        image: WALL_IMAGES[Math.floor(Math.random() * WALL_IMAGES.length)],
        x,
        y: SPAWN_Y,
        w: WALL_W,
        h: WALL_H,
        dead: false,
        el: null,
        frameIdx: 0,
        frameTime: 0,
      });
    } else if (rand < 40) {
      // Лужа: 20% волн.
      const x = KL_W * (0.15 + Math.random() * 0.69);
      objs.push({
        id: nextIdRef.current++,
        kind: "pool",
        image: POOL_IMAGES[Math.floor(Math.random() * POOL_IMAGES.length)],
        x,
        y: SPAWN_Y,
        w: POOL_SIZE,
        h: POOL_SIZE,
        dead: false,
        el: null,
        frameIdx: 0,
        frameTime: 0,
      });
    } else {
      // Вертикальная дорожка из 7 монет: 60% волн.
      const x = KL_W * (0.05 + Math.random() * 0.89);
      for (let realY = -3; realY <= 3; realY += 1) {
        objs.push({
          id: nextIdRef.current++,
          kind: "coin",
          image: COIN_FRAMES[0],
          x,
          y: SPAWN_Y - realY * KL_H * 0.07,
          w: COIN_SIZE,
          h: COIN_SIZE,
          dead: false,
          el: null,
          frameIdx: 0,
          frameTime: 0,
        });
      }
    }
    syncObjects();
  };

  const resetHedgehog = () => {
    const h = hedgeRef.current;
    h.x = KL_W * 0.5;
    h.y = KL_H * 0.9;
    h.targetX = h.x;
    h.targetY = h.y;
    h.frameIdx = 0;
    h.frameTime = 0;
    if (hedgeElRef.current) {
      hedgeElRef.current.setAttribute("src", kidsImg(RUN_FRAMES[0]));
      hedgeElRef.current.removeAttribute("data-frame");
      hedgeElRef.current.style.zIndex = "5";
      hedgeElRef.current.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${h.y - HEDGE_SIZE / 2}px)`;
    }
  };

  const startGame = () => {
    if (overTimerRef.current !== null) {
      window.clearTimeout(overTimerRef.current);
      overTimerRef.current = null;
    }
    dieRef.current = null;
    objectsRef.current = [];
    resetHedgehog();
    scoreRef.current = 0;
    setScore(0);
    secondsLeftRef.current = ROUND_SECONDS;
    setSecondsLeft(ROUND_SECONDS);
    spawnBanner("start");
    spawnWave();
    syncObjects();
    phaseRef.current = "playing";
    setPhase("playing");
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let clock = 0; // время текущего раунда (только пока идёт игра)
    let animClock = 0; // общий таймер для анимации монет в HUD
    let spawnAcc = 0;
    let timerAcc = 0;
    let finishShown = false;

    const endGame = (kind: DieKind) => {
      if (phaseRef.current !== "playing") return;
      phaseRef.current = "over";
      setPhase("over");
      const h = hedgeRef.current;
      if (kind === "hit") {
        h.y += HEDGE_SIZE * 0.25;
        audioRef.current.playSfx("gameBrick", 0.7);
        window.setTimeout(() => audioRef.current.playSfx("flyingStars", 0.55), 350);
      } else if (kind === "fall") {
        audioRef.current.playSfx("fallPuddle", 0.75);
      }
      dieRef.current = { kind, elapsed: 0 };
      setLastResult(scoreRef.current);
      overTimerRef.current = window.setTimeout(() => {
        overTimerRef.current = null;
        if (phaseRef.current === "over") {
          phaseRef.current = "ready";
          setPhase("ready");
        }
      }, 3000);
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      animClock += dt;

      // Монетка в HUD.
      if (hudCoinElRef.current) {
        const src = kidsImg(COIN_FRAMES[Math.floor(animClock / COIN_FRAME_TIME) % COIN_FRAMES.length]);
        if (hudCoinElRef.current.getAttribute("src") !== src) hudCoinElRef.current.setAttribute("src", src);
      }

      const h = hedgeRef.current;
      const hedgeEl = hedgeElRef.current;

      if (phaseRef.current === "playing") {
        clock += dt;

        // Трава едет вниз: 300h за 10 секунд, затем сброс.
        if (grassElRef.current) {
          const g = (clock % 10) / 10;
          grassElRef.current.style.transform = `translateY(${g * GRASS_TRAVEL}px)`;
        }

        // Ёжик бежит к цели.
        const dx = h.targetX - h.x;
        const dy = h.targetY - h.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.5) {
          const stepLen = Math.min(dist, HEDGE_SPEED * dt);
          h.x += (dx / dist) * stepLen;
          h.y += (dy / dist) * stepLen;
        }
        h.frameTime += dt;
        const runIdx = Math.floor(h.frameTime / RUN_FRAME_TIME) % RUN_FRAMES.length;
        if (runIdx !== h.frameIdx && hedgeEl) {
          h.frameIdx = runIdx;
          hedgeEl.setAttribute("src", kidsImg(RUN_FRAMES[runIdx]));
        }
        if (hedgeEl) {
          hedgeEl.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${h.y - HEDGE_SIZE / 2}px)`;
        }

        // Движение стен, луж, монет и лент.
        const objs = objectsRef.current;
        let changed = false;
        let hitKind: DieKind | null = null;

        for (const o of objs) {
          if (o.dead) continue;
          o.y += SCROLL_SPEED * dt;
          if (o.kind === "coin") {
            o.frameTime += dt;
            const idx = Math.floor(o.frameTime / COIN_FRAME_TIME) % COIN_FRAMES.length;
            if (idx !== o.frameIdx && o.el) {
              o.frameIdx = idx;
              o.el.setAttribute("src", kidsImg(COIN_FRAMES[idx]));
            }
          }
          if (o.kind === "start" || o.kind === "finish") {
            if (o.y > KL_H + o.h) {
              o.dead = true;
              changed = true;
            } else {
              placeObj(o);
            }
            continue;
          }

          // Столкновения (пока ёжик ещё жив).
          if (hitKind === null) {
            if (o.kind === "coin") {
              if (Math.hypot(o.x - h.x, o.y - h.y) < HEDGE_R + COIN_SIZE / 2) {
                o.dead = true;
                changed = true;
                const next = scoreRef.current + 1;
                scoreRef.current = next;
                setScore(next);
                if (next > bestRef.current) {
                  bestRef.current = next;
                  kidsSetBest("runner", next);
                }
                audioRef.current.playSfx("getCoin", 0.45);
                continue;
              }
            } else if (o.kind === "wall") {
              const halfW = (KL_W * 0.3) / 2;
              const halfH = (KL_H * 0.15) / 2;
              const cx = Math.max(o.x - halfW, Math.min(h.x, o.x + halfW));
              const cy = Math.max(o.y - halfH, Math.min(h.y, o.y + halfH));
              if (Math.hypot(h.x - cx, h.y - cy) < HEDGE_R) {
                hitKind = "hit";
              }
            } else if (o.kind === "pool") {
              if (Math.hypot(o.x - h.x, o.y - h.y) < HEDGE_R + POOL_SIZE * 0.1) {
                hitKind = "fall";
              }
            }
          }

          if (o.y > KL_H + o.h) {
            o.dead = true;
            changed = true;
          } else {
            placeObj(o);
          }
        }

        if (changed) {
          objectsRef.current = objs.filter((o) => !o.dead);
          syncObjects();
        }

        if (hitKind !== null) {
          endGame(hitKind);
        } else {
          // Таймер раунда и волны препятствий раз в секунду.
          timerAcc += dt;
          while (timerAcc >= 1 && phaseRef.current === "playing") {
            timerAcc -= 1;
            const nextSec = secondsLeftRef.current - 1;
            secondsLeftRef.current = nextSec;
            setSecondsLeft(nextSec);
            if (nextSec === 3 && !finishShown) {
              finishShown = true;
              spawnBanner("finish");
              syncObjects();
            }
            if (nextSec <= 0) {
              endGame("time");
            }
          }
          spawnAcc += dt;
          while (spawnAcc >= 1 && phaseRef.current === "playing") {
            spawnAcc -= 1;
            spawnWave();
          }
        }
      } else if (dieRef.current) {
        // Анимация проигрыша: удар о стену или падение в лужу.
        dieRef.current.elapsed += dt;
        const t = dieRef.current.elapsed;
        if (hedgeEl) {
          if (dieRef.current.kind === "hit") {
            const durA = HIT_FRAMES_A.length * HIT_FRAME_A_TIME;
            const frame =
              t < durA
                ? HIT_FRAMES_A[Math.min(HIT_FRAMES_A.length - 1, Math.floor(t / HIT_FRAME_A_TIME))]
                : HIT_FRAMES_B[Math.floor((t - durA) / HIT_FRAME_B_TIME) % HIT_FRAMES_B.length];
            if (hedgeEl.getAttribute("data-frame") !== frame) {
              hedgeEl.setAttribute("data-frame", frame);
              hedgeEl.setAttribute("src", kidsImg(frame));
            }
            hedgeEl.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${h.y - HEDGE_SIZE / 2}px)`;
          } else if (dieRef.current.kind === "fall") {
            const up = -HEDGE_SIZE * 0.4 * Math.min(1, t / 0.1);
            const scale = 1.5;
            const frame = FALL_FRAMES[Math.min(FALL_FRAMES.length - 1, Math.floor(t / FALL_FRAME_TIME))];
            if (hedgeEl.getAttribute("data-frame") !== frame) {
              hedgeEl.setAttribute("data-frame", frame);
              hedgeEl.setAttribute("src", kidsImg(frame));
            }
            hedgeEl.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${h.y + up - HEDGE_SIZE / 2}px) scale(${scale})`;
            hedgeEl.style.zIndex = "9";
          } else {
            // Время вышло — ёжик замирает на месте.
            hedgeEl.style.transform = `translate(${h.x - HEDGE_SIZE / 2}px, ${h.y - HEDGE_SIZE / 2}px)`;
          }
        }
      }

      // Монеты HUD и объекты, у которых поменялся DOM-узел, позиционируем сразу.
      for (const o of objectsRef.current) {
        if (o.el) placeObj(o);
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- игровые хелперы читают ref-объекты и не должны пересоздавать rAF-цикл
  }, []);

  useEffect(() => {
    const audioApi = audioRef.current;
    return () => {
      if (overTimerRef.current !== null) window.clearTimeout(overTimerRef.current);
      audioApi.stopAll();
    };
  }, []);

  const moveHedgehog = (p: LogicalPoint) => {
    if (phaseRef.current !== "playing") return;
    const h = hedgeRef.current;
    h.targetX = Math.max(0, Math.min(KL_W, p.x));
    h.targetY = Math.max(0, Math.min(KL_H, p.y));
  };

  const onDown = (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current !== "playing") return;
    e.preventDefault();
    moveHedgehog(p);
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <KidsScaledStage
        testId="runner-stage"
        maxWidth={430}
        className="mt-4"
        bg="#98dff5"
        onDown={onDown}
        onMove={(p) => moveHedgehog(p)}
      >
        {/* Трава: высокая текстура едет вниз и зацикливается. */}
        <div
          ref={grassElRef}
          className="pointer-events-none absolute left-0 select-none"
          style={{ top: GRASS_TOP, width: KL_W, height: KL_H * 4, zIndex: 1, willChange: "transform" }}
        >
          <img src={kidsImg("catRunningGrass")} alt="" draggable={false} className="h-full w-full select-none object-fill" />
        </div>

        {/* Стены, лужи, монеты, ленты старта и финиша. */}
        {objects.map((o) =>
          o.kind === "start" || o.kind === "finish" ? (
            <img
              key={o.id}
              ref={(el) => {
                o.el = el;
              }}
              src={kidsImg(o.image)}
              alt=""
              draggable={false}
              data-testid={`runner-banner-${o.kind}`}
              className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain"
              style={{ width: o.w, height: o.h, zIndex: 7, transform: `translate(${o.x - o.w / 2}px, ${o.y - o.h / 2}px)` }}
            />
          ) : (
            <img
              key={o.id}
              ref={(el) => {
                o.el = el;
              }}
              src={kidsImg(o.image)}
              alt=""
              draggable={false}
              data-testid={`runner-${o.kind}`}
              className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain"
              style={{
                width: o.w,
                height: o.h,
                zIndex: o.kind === "pool" ? 2 : 6,
                transform: `translate(${o.x - o.w / 2}px, ${o.y - o.h / 2}px)`,
              }}
            />
          ),
        )}

        {/* Ёжик. */}
        <img
          ref={hedgeElRef}
          src={kidsImg("run_00001")}
          alt="Ёжик"
          data-testid="runner-hedgehog"
          draggable={false}
          className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain"
          style={{
            width: HEDGE_SIZE,
            height: HEDGE_SIZE,
            zIndex: 5,
            transform: `translate(${KL_W * 0.5 - HEDGE_SIZE / 2}px, ${KL_H * 0.9 - HEDGE_SIZE / 2}px)`,
          }}
        />

        {/* Счётчик монет (сверху справа) и таймер (снизу справа) — как в оригинале. */}
        <img
          ref={hudCoinElRef}
          src={kidsImg("coin01")}
          alt=""
          draggable={false}
          className="pointer-events-none absolute select-none object-contain"
          style={{ left: KL_W * 0.7 - COIN_SIZE / 2, top: KL_H - KL_H * 0.94 - COIN_SIZE / 2, width: COIN_SIZE, height: COIN_SIZE, zIndex: 12 }}
        />
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center font-bold text-black"
          style={{ left: KL_W * 0.82, top: KL_H - KL_H * 0.94 + KL_W * 0.03, fontFamily: '"Chalkduster", "Chalkboard SE", cursive', fontSize: 26, lineHeight: 1, zIndex: 12, textShadow: "0 1px 0 rgba(255,255,255,0.65)" }}
          data-testid="runner-score"
        >
          {score}
        </div>
        <img
          src={kidsImg("clock1-min")}
          alt=""
          draggable={false}
          className="pointer-events-none absolute select-none object-contain"
          style={{ left: KL_W * 0.7 - KL_W * 0.06, top: KL_H - KL_W * 0.1 - KL_W * 0.06, width: KL_W * 0.12, height: KL_W * 0.12, zIndex: 12 }}
        />
        <div
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-center font-bold text-black"
          style={{
            left: KL_W * 0.85,
            top: KL_H - KL_W * 0.05,
            fontFamily: '"Chalkduster", "Chalkboard SE", cursive',
            fontSize: 30,
            lineHeight: 1,
            zIndex: 12,
            color: secondsLeft <= 10 ? "#b91c1c" : "#111827",
            textShadow: "0 1px 0 rgba(255,255,255,0.65)",
          }}
          data-testid="runner-timer"
        >
          {secondsLeft}
        </div>

        {/* Стартовое окно: сверху «Лучший», посередине «Результат», снизу «Играть» (как в CatGoUPGame). */}
        {phase === "ready" && (
          <div
            className="absolute z-40"
            style={{ left: 0, top: 146, width: 375, height: 375 }}
            data-testid="runner-start"
            onClick={startGame}
          >
            <img src={kidsImg("hedgehogStartImage")} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill" />
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-black"
              style={{ left: "34.5%", top: "27.1%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 20, fontWeight: 700 }}
              data-testid="runner-best"
            >
              Лучший: {best.runner}
            </div>
            <div
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-center text-black"
              style={{ left: "34.5%", top: "47.6%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 20, fontWeight: 700 }}
              data-testid="runner-result"
            >
              Результат: {lastResult}
            </div>
            <button
              type="button"
              data-testid="runner-play"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                startGame();
              }}
              className="absolute flex cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-black transition-transform hover:scale-105 active:scale-95"
              style={{ left: "13.6%", top: "63.6%", width: "41.9%", height: "9.5%", fontFamily: '"Marker Felt", "Chalkboard SE", cursive', fontSize: 30, fontWeight: 700, lineHeight: 1 }}
            >
              Играть
            </button>
          </div>
        )}
      </KidsScaledStage>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Водите пальцем или мышью по полю — ёжик бежит за пальцем. Собирайте монеты, не врезайтесь в стены и не попадайте в лужи. Раунд длится 2 минуты.
      </p>
      {/* Скрытый предзагрузчик всех спрайтов игры (кадры бега, удара, падения, монет, стен и луж). */}
      <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 h-px w-px overflow-hidden opacity-0">
        {PRELOAD_IMAGES.map((name) => (
          <img key={name} src={kidsImg(name)} alt="" draggable={false} />
        ))}
      </div>
    </KidsShell>
  );
}
