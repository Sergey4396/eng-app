"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import RotateDeviceOverlay from "@/components/RotateDeviceOverlay";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import {
  POEM_STAGE_HEIGHT,
  POEM_STAGE_WIDTH,
  POEM_TEXT_LEFT,
  computePoemLayout,
  evalPoemSceneExpr,
  hitTest,
  parseTimeValue,
  pickPoemScaleIndex,
  poemNodeStyle,
  type PoemAnimOp,
  type PoemLayoutNode,
  type PoemScaleIndex,
  type PoemScene,
  type PoemSceneNode,
} from "@/lib/poems";

type Offset = { dx: number; dy: number };

type StageView = { w: number; h: number; s: PoemScaleIndex };

const ZERO_OFFSET: Offset = { dx: 0, dy: 0 };

// «noImage» в исходных сценах — белый квадрат-заглушка; для нас это «ничего не показывать».
const TRANSPARENT_IMAGE =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

type ActiveAnim = {
  frames: string[];
  tpfMs: number;
  start: number;
  index: number;
};

type ActiveMove = {
  axis: "x" | "y";
  base: Offset;
  from: number;
  to: number;
  start: number;
  duration: number;
};

type PoemScenePlayerProps = {
  letter: string;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
};

const roundButtonClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background/70 text-xl leading-none text-foreground/75 backdrop-blur transition-colors hover:bg-foreground/5 hover:text-foreground";

export default function PoemScenePlayer({
  letter,
  onBack,
  onPrev,
  onNext,
}: PoemScenePlayerProps) {
  const [scene, setScene] = useState<PoemScene | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  /** URL текущей картинки для каждого узла. */
  const [images, setImages] = useState<Record<string, string>>({});
  const [offsets, setOffsets] = useState<Record<string, Offset>>({});
  const [hiddenNodes, setHiddenNodes] = useState<Record<string, boolean>>({});

  const isDesktop = useIsDesktop();
  // Реальный размер сцены на экране (для тач-устройств сцена занимает весь экран).
  const [stageSize, setStageSize] = useState<{ w: number; h: number } | null>(() =>
    typeof window === "undefined" ? null : { w: window.innerWidth, h: window.innerHeight },
  );

  const stageRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<PoemScene | null>(null);
  const layoutRef = useRef<Map<string, PoemLayoutNode>>(new Map());
  const viewRef = useRef<StageView>({ w: POEM_STAGE_WIDTH, h: POEM_STAGE_HEIGHT, s: 0 });
  const animsRef = useRef<Map<string, ActiveAnim>>(new Map());
  const movesRef = useRef<Map<string, ActiveMove>>(new Map());
  const offsetsRef = useRef<Record<string, Offset>>({});
  const timersRef = useRef<number[]>([]);
  const audioCacheRef = useRef<Map<string, HTMLAudioElement>>(new Map());
  const poemAudioRef = useRef<HTMLAudioElement | null>(null);
  const cooldownUntilRef = useRef<Record<number, number>>({});
  const restartLockRef = useRef(false);
  const toggleIndexRef = useRef<Map<string, number>>(new Map());

  const removeTimer = useCallback((id: number) => {
    timersRef.current = timersRef.current.filter((timer) => timer !== id);
  }, []);

  const getAudio = useCallback((url: string): HTMLAudioElement => {
    const cache = audioCacheRef.current;
    let audio = cache.get(url);
    if (!audio) {
      audio = new Audio(url);
      audio.preload = "auto";
      cache.set(url, audio);
    }
    return audio;
  }, []);

  const playAudio = useCallback(
    (url: string, asPoem: boolean) => {
      try {
        const audio = getAudio(url);
        audio.currentTime = 0;
        if (asPoem) {
          poemAudioRef.current = audio;
        }
        void audio.play().catch(() => {});
      } catch {
        // звук не критичен для работы сцены
      }
    },
    [getAudio],
  );

  const playSoundByName = useCallback(
    (name: string) => {
      const current = sceneRef.current;
      if (!current) {
        return;
      }
      let url = current.soundUrls[name];
      if (!url && (name === current.letter || name === current.restart.sound)) {
        url = current.poemSoundUrl;
      }
      if (url) {
        playAudio(url, false);
      }
    },
    [playAudio],
  );

  const startAnimate = useCallback((nodeId: string, frames: string[], timePerFrame: number) => {
    const current = sceneRef.current;
    if (!current) {
      return;
    }
    const urls = frames
      .map((name) =>
        name === "noImage" ? TRANSPARENT_IMAGE : current.imageUrls[name],
      )
      .filter((url): url is string => Boolean(url));
    if (urls.length === 0 || urls.every((url) => url === TRANSPARENT_IMAGE)) {
      return;
    }
    const tpfMs = Math.max(16, timePerFrame * 1000);
    animsRef.current.set(nodeId, {
      frames: urls,
      tpfMs,
      start: performance.now(),
      index: -1,
    });
  }, []);

  const runOps = useCallback(
    async (ops: PoemAnimOp[], target?: string) => {
      const current = sceneRef.current;
      if (!current) {
        return;
      }
      const sc: PoemScene = current;
      const layout = layoutRef.current;

      const sleep = (ms: number) =>
        new Promise<void>((resolve) => {
          const id = window.setTimeout(() => {
            removeTimer(id);
            resolve();
          }, Math.max(0, ms));
          timersRef.current.push(id);
        });

      const startMove = (nodeId: string, axis: "x" | "y", targetValue: number, durationMs: number) => {
        const node = layout.get(nodeId);
        if (!node) {
          return Promise.resolve();
        }
        const base = offsetsRef.current[nodeId] ?? ZERO_OFFSET;
        const from = axis === "x" ? base.dx : base.dy;
        const to = targetValue - (axis === "x" ? node.relX : node.relY);
        const finish: Offset =
          axis === "x" ? { dx: to, dy: base.dy } : { dx: base.dx, dy: to };

        if (durationMs <= 0) {
          offsetsRef.current[nodeId] = finish;
          setOffsets((prev) => ({ ...prev, [nodeId]: finish }));
          return Promise.resolve();
        }

        movesRef.current.set(nodeId, {
          axis,
          base,
          from,
          to,
          start: performance.now(),
          duration: durationMs,
        });

        return new Promise<void>((resolve) => {
          const id = window.setTimeout(() => {
            removeTimer(id);
            movesRef.current.delete(nodeId);
            offsetsRef.current[nodeId] = finish;
            setOffsets((prev) => ({ ...prev, [nodeId]: finish }));
            resolve();
          }, durationMs);
          timersRef.current.push(id);
        });
      };

      async function execOps(list: PoemAnimOp[], tgt?: string): Promise<void> {
        for (const op of list) {
          await exec(op, tgt);
        }
      }

      async function exec(op: PoemAnimOp | null | undefined, tgt?: string): Promise<void> {
        if (!op) {
          return;
        }
        switch (op.type) {
          case "animate": {
            const nodeId = op.node ?? tgt;
            if (nodeId) {
              startAnimate(nodeId, op.frames, parseTimeValue(op.timePerFrame));
            }
            return;
          }
          case "toggleAnimate": {
            const nodeId = op.node ?? tgt;
            if (!nodeId || op.frameSets.length === 0) {
              return;
            }
            const key = nodeId;
            const index = toggleIndexRef.current.get(key) ?? 0;
            toggleIndexRef.current.set(key, index + 1);
            const frames = op.frameSets[index % op.frameSets.length];
            startAnimate(nodeId, frames, parseTimeValue(op.timePerFrame));
            return;
          }
          case "setTexture": {
            if (op.image === "noImage") {
              setImages((prev) => ({ ...prev, [op.node]: TRANSPARENT_IMAGE }));
              return;
            }
            const url = sc.imageUrls[op.image];
            if (url) {
              setImages((prev) => ({ ...prev, [op.node]: url }));
            }
            return;
          }
          case "hidden": {
            setHiddenNodes((prev) => ({ ...prev, [op.node]: op.value }));
            return;
          }
          case "sound": {
            playSoundByName(op.name);
            return;
          }
          case "wait": {
            await sleep(parseTimeValue(op.duration) * 1000);
            return;
          }
          case "moveTo": {
            const nodeId = tgt;
            if (!nodeId) {
              return;
            }
            const v = viewRef.current;
            const value = evalPoemSceneExpr(sc, layout, op.value, v.w, v.h, v.s);
            await startMove(nodeId, op.axis, value, parseTimeValue(op.duration) * 1000);
            return;
          }
          case "call": {
            const anim = sc.anims[op.anim];
            if (anim) {
              void execOps(anim.ops);
            }
            return;
          }
          case "ops": {
            await execOps(op.ops, tgt);
            return;
          }
          case "sequence": {
            await execOps(op.items, op.target ?? tgt);
            return;
          }
          case "repeat": {
            for (let i = 0; i < op.count; i += 1) {
              await exec(op.action, op.target ?? tgt);
            }
            return;
          }
          case "runAction": {
            await exec(op.action, op.target ?? tgt);
            return;
          }
          default: {
            return;
          }
        }
      }

      await execOps(ops, target);
    },
    [playSoundByName, removeTimer, startAnimate],
  );

  const restartPoem = useCallback(() => {
    const current = sceneRef.current;
    if (!current || restartLockRef.current) {
      return;
    }
    restartLockRef.current = true;

    void runOps(current.showPoem.ops);

    if (poemAudioRef.current) {
      try {
        poemAudioRef.current.pause();
      } catch {
        // ignore
      }
      poemAudioRef.current = null;
    }

    const soundTimer = window.setTimeout(() => {
      removeTimer(soundTimer);
      playAudio(current.poemSoundUrl, true);
    }, Math.max(0, current.restart.soundDelay * 1000));
    timersRef.current.push(soundTimer);

    const lockTimer = window.setTimeout(() => {
      removeTimer(lockTimer);
      restartLockRef.current = false;
    }, Math.max(0, current.restart.lock * 1000));
    timersRef.current.push(lockTimer);
  }, [playAudio, removeTimer, runOps]);

  // Загрузка сцены и предзагрузка картинок (компонент пересоздаётся под каждую букву через key).
  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(`/poems/scenes/${letter}.json`);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data = (await response.json()) as PoemScene;

        const urls = Array.from(new Set(Object.values(data.imageUrls)));
        await Promise.all(
          urls.map(
            (url) =>
              new Promise<void>((resolve) => {
                const image = new Image();
                image.onload = () => resolve();
                image.onerror = () => resolve();
                image.src = url;
              }),
          ),
        );

        if (cancelled) {
          return;
        }

        sceneRef.current = data;
        offsetsRef.current = {};
        animsRef.current.clear();
        movesRef.current.clear();
        cooldownUntilRef.current = {};
        toggleIndexRef.current.clear();
        restartLockRef.current = false;

        const initial: Record<string, string> = {};
        for (const node of data.nodes) {
          if (node.image && node.image !== "noImage" && data.imageUrls[node.image]) {
            initial[node.id] = data.imageUrls[node.image];
          }
        }
        setImages(initial);
        setScene(data);
        setReady(true);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Не удалось загрузить стих");
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [letter]);

  // Цикл анимаций: кадры спрайтов и перемещения (moveTo).
  useEffect(() => {
    if (!ready || !scene) {
      return;
    }
    let raf = 0;
    let stopped = false;

    const tick = (now: number) => {
      if (stopped) {
        return;
      }

      const imageUpdates: Record<string, string> = {};
      animsRef.current.forEach((anim, nodeId) => {
        const elapsed = now - anim.start;
        const index = Math.min(anim.frames.length - 1, Math.floor(elapsed / anim.tpfMs));
        if (index !== anim.index) {
          anim.index = index;
          imageUpdates[nodeId] = anim.frames[index];
        }
        if (elapsed >= anim.frames.length * anim.tpfMs) {
          animsRef.current.delete(nodeId);
        }
      });
      if (Object.keys(imageUpdates).length > 0) {
        setImages((prev) => ({ ...prev, ...imageUpdates }));
      }

      const changedOffsets: Array<[string, Offset]> = [];
      movesRef.current.forEach((move, nodeId) => {
        const progress =
          move.duration <= 0 ? 1 : Math.min(1, (now - move.start) / move.duration);
        const value = move.from + (move.to - move.from) * progress;
        const offset: Offset =
          move.axis === "x"
            ? { dx: value, dy: move.base.dy }
            : { dx: move.base.dx, dy: value };
        changedOffsets.push([nodeId, offset]);
        if (progress >= 1) {
          movesRef.current.delete(nodeId);
          offsetsRef.current[nodeId] = offset;
        }
      });
      if (changedOffsets.length > 0) {
        setOffsets((prev) => {
          const next = { ...prev };
          for (const [nodeId, offset] of changedOffsets) {
            next[nodeId] = offset;
          }
          return next;
        });
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    restartPoem();

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
    };
  }, [ready, scene, restartPoem]);

  // Остановка звуков и таймеров при уходе со сцены.
  useEffect(() => {
    const audioCache = audioCacheRef.current;
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
      audioCache.forEach((audio) => {
        try {
          audio.pause();
        } catch {
          // ignore
        }
      });
      restartLockRef.current = false;
    };
  }, []);

  // Логический размер сцены: на десктопе — фиксированные 667×375 (вариант s=0),
  // на телефонах/планшетах — реальный размер экрана (фон и сцена занимают весь экран),
  // а вариант адаптации (s) подбирается под соотношение сторон устройства.
  const view = useMemo<StageView>(() => {
    if (isDesktop) {
      return { w: POEM_STAGE_WIDTH, h: POEM_STAGE_HEIGHT, s: 0 };
    }
    const w = stageSize?.w || POEM_STAGE_WIDTH;
    const h = stageSize?.h || POEM_STAGE_HEIGHT;
    return { w, h, s: pickPoemScaleIndex(w / h) };
  }, [isDesktop, stageSize]);

  const layout = useMemo(() => {
    if (!scene) {
      return new Map<string, PoemLayoutNode>();
    }
    const map = computePoemLayout(scene, view.w, view.h, view.s);
    if (!isDesktop) {
      const letter = map.get("letterNode");
      if (letter) {
        // В сцене C буква в исходнике заметно крупнее остальных — на мобильных чуть уменьшаем её.
        if (scene.letter === "C") {
          letter.width *= 0.78;
          letter.height *= 0.78;
        }
        // Кнопка «назад» лежит поверх сцены в левом верхнем углу: сдвигаем букву вправо
        // примерно на 18% её ширины, но не дальше, чем начинается текст стиха.
        const desiredShift = letter.width * 0.18;
        const letterRight = letter.absX + letter.width / 2;
        let shift = desiredShift;
        const poem = map.get("poem");
        if (poem && poem.width > 0) {
          const textLeft =
            poem.absX - poem.width / 2 + poem.width * (POEM_TEXT_LEFT[scene.letter] ?? 0.05);
          const allowed = textLeft - 6 - letterRight;
          shift = Math.min(shift, Math.max(0, allowed));
        }
        if (shift > 0) {
          letter.absX += shift;
          letter.relX += shift;
        }
      }
    }
    return map;
  }, [scene, view, isDesktop]);

  // Синхронизируем refs до запуска эффектов ниже (ими пользуются анимации и обработчик нажатий).
  useEffect(() => {
    layoutRef.current = layout;
    viewRef.current = view;
  }, [layout, view]);

  // Следим за реальным размером сцены на тач-устройствах (поворот экрана, панели браузера).
  useEffect(() => {
    if (isDesktop || !ready) {
      return;
    }
    const element = stageRef.current;
    if (!element) {
      return;
    }
    const update = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }
      setStageSize((prev) =>
        prev && Math.abs(prev.w - rect.width) < 0.5 && Math.abs(prev.h - rect.height) < 0.5
          ? prev
          : { w: rect.width, h: rect.height },
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("orientationchange", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("orientationchange", update);
    };
  }, [isDesktop, ready]);

  const orderedNodes = useMemo(() => {
    const items: Array<{ def: PoemSceneNode; node: PoemLayoutNode; index: number }> = [];
    if (!scene) {
      return items;
    }
    scene.nodes.forEach((def, index) => {
      const node = layout.get(def.id);
      if (node) {
        items.push({ def, node, index });
      }
    });
    items.sort((a, b) => a.node.z - b.node.z || a.index - b.index);
    return items;
  }, [scene, layout]);

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    const current = sceneRef.current;
    const stage = stageRef.current;
    if (!current || !stage) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }
    const v = viewRef.current;
    const x = ((event.clientX - rect.left) / rect.width) * v.w;
    const y = v.h - ((event.clientY - rect.top) / rect.height) * v.h;
    const now = performance.now();

    for (const entry of current.touches) {
      if (entry.guard) {
        const slot = Number(entry.guard.replace("canDoNewAction", ""));
        if ((cooldownUntilRef.current[slot] ?? 0) > now) {
          continue;
        }
      }
      if (!hitTest(layoutRef.current, entry.hit, entry.space ?? null, x, y)) {
        continue;
      }
      if (entry.cooldown) {
        cooldownUntilRef.current[entry.cooldown.slot] = now + entry.cooldown.seconds * 1000;
      }
      if (entry.kind === "restart") {
        restartPoem();
        continue;
      }
      for (const animName of entry.anims ?? []) {
        const anim = current.anims[animName];
        if (anim) {
          void runOps(anim.ops);
        }
      }
    }
  }

  return (
    <main className="poem-main relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="poem-glow pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-amber-400/20 blur-[130px] dark:bg-indigo-500/20"
      />

      <div className="poem-shell relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-5 sm:px-6">
        <header className="poem-topbar flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Все стихи"
            className={roundButtonClass + " poem-ctrl poem-back w-auto gap-2 px-4 text-sm font-medium"}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="poem-back-icon h-5 w-5 shrink-0"
            >
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
            <span className="poem-back-label">Все стихи</span>
          </button>
          <div className="flex items-center gap-2">
            <span className="poem-letter-tag mr-1 text-sm text-foreground/50">Буква {letter}</span>
            <div className="poem-nav flex items-center gap-2">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Предыдущий стих"
                className={roundButtonClass + " poem-ctrl poem-prev p-0"}
              >
                <img
                  src="/poems/img/poem-btn-prev.png"
                  alt=""
                  draggable={false}
                  className="poem-nav-img"
                />
                <span className="poem-nav-glyph">‹</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Следующий стих"
                className={roundButtonClass + " poem-ctrl poem-next p-0"}
              >
                <img
                  src="/poems/img/poem-btn-next.png"
                  alt=""
                  draggable={false}
                  className="poem-nav-img"
                />
                <span className="poem-nav-glyph">›</span>
              </button>
            </div>
          </div>
        </header>

        <div className="poem-body flex flex-1 flex-col items-center justify-center gap-4 py-4">
          {error && (
            <div className="rounded-2xl border border-red-500/25 bg-red-500/10 px-5 py-4 text-sm text-red-600 dark:text-red-400">
              Не удалось загрузить стих: {error}
            </div>
          )}

          {!error && !ready && (
            <div className="text-sm text-neutral-500">Загружаем стих…</div>
          )}

          {ready && scene && (
            <>
              <div
                ref={stageRef}
                onPointerDown={handlePointerDown}
                className="poem-stage relative shrink-0 cursor-pointer touch-manipulation select-none overflow-hidden rounded-[28px] border border-black/10 bg-white shadow-2xl shadow-black/25"
              >
                {orderedNodes.map(({ def, node, index }) => {
                  const url =
                    images[def.id] ??
                    (def.image && def.image !== "noImage"
                      ? scene.imageUrls[def.image]
                      : undefined);
                  if (!url || hiddenNodes[def.id]) {
                    return null;
                  }
                  const offset = offsets[def.id] ?? ZERO_OFFSET;
                  const style = poemNodeStyle(node, offset, view.w, view.h);
                  return (
                    <img
                      key={def.id}
                      src={url}
                      alt=""
                      draggable={false}
                      className="pointer-events-none absolute max-w-none select-none"
                      style={{
                        ...style,
                        zIndex: Math.round(node.z * 100) + index,
                      }}
                    />
                  );
                })}
              </div>

              <p className="poem-hint max-w-md text-center text-xs leading-relaxed text-foreground/45">
                Нажимайте на предметы и персонажей — они оживают. Нажмите на сам стих, чтобы
                прослушать его ещё раз.
              </p>
            </>
          )}
        </div>
      </div>
      <RotateDeviceOverlay />
    </main>
  );
}
