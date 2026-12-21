"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  EN_POEM_NAV_NEXT,
  EN_POEM_NAV_PREV,
  type EnPoemHubItem,
} from "@/lib/englishPoems";
import {
  EN_POEM_STAGES,
  EnPoemRuntime,
  pickEnPoemStage,
  type EnPoemSceneDef,
  type StageProfile,
} from "@/lib/englishPoemsRuntime";
import { EN_POEM_FRAMES } from "@/lib/englishPoemsFrames";
import { EN_POEM_IMAGE_MAP } from "@/lib/englishPoemsAssets";
import type { EnPoemAudioApi } from "@/hooks/useEnPoemAudio";
import PortraitDeviceOverlay from "@/components/PortraitDeviceOverlay";
import {
  EnPoemInfoScene,
  EnPoemPenScene,
  EnPoemSpinnerScene,
} from "@/components/EnglishPoemSpecials";

const roundButtonClass =
  "flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background/70 text-xl leading-none text-foreground/75 backdrop-blur transition-colors hover:bg-foreground/5 hover:text-foreground";

function collectFrames(value: unknown, out: string[]): void {
  if (typeof value === "string") {
    out.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectFrames(item, out);
  }
}

/** Хост для сцены-рантайма: создаёт движок, пробрасывает касания и грузит кадры. */
function RuntimeStage({
  def,
  stage,
  audio,
}: {
  def: EnPoemSceneDef;
  stage: StageProfile;
  audio: EnPoemAudioApi;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<EnPoemRuntime | null>(null);
  const activePointerRef = useRef<number | null>(null);
  const [ready, setReady] = useState(false);

  const handleReady = useCallback(() => setReady(true), []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    setReady(false);
    host.innerHTML = "";
    const runtime = new EnPoemRuntime(host, stage, {
      sfx: audio.sfx,
      poem: audio.playPoem,
      stopPoem: audio.stopPoem,
      onReady: handleReady,
    });
    runtimeRef.current = runtime;
    if (def.framesKey) {
      const table = EN_POEM_FRAMES[def.framesKey];
      if (table) {
        const names: string[] = [];
        collectFrames(table, names);
        runtime.preload(names);
      }
    }
    try {
      def.build(runtime);
    } catch (err) {
      console.error(`[english-poems] ошибка сцены ${def.id}`, err);
    }
    runtime.flush();
    if (process.env.NODE_ENV !== "production") {
      (window as unknown as { __enPoemDebug?: unknown }).__enPoemDebug = {
        runtime,
        images: EN_POEM_IMAGE_MAP,
        def,
      };
    }
    // Страховка: если картинки уже в кэше и load не успел сработать — показываем сцену.
    const fallback = window.setTimeout(() => setReady(true), 1500);
    return () => {
      window.clearTimeout(fallback);
      activePointerRef.current = null;
      runtime.destroy();
      runtimeRef.current = null;
      if (process.env.NODE_ENV !== "production") {
        delete (window as unknown as { __enPoemDebug?: unknown }).__enPoemDebug;
      }
    };
  }, [def, stage, audio, handleReady]);

  const toStage = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * stage.w,
      y: ((rect.bottom - e.clientY) / rect.height) * stage.h,
    };
  };

  return (
    <>
      <div
        ref={hostRef}
        className="en-poem-canvas"
        style={{ width: stage.w, height: stage.h, cursor: "pointer" }}
        onPointerDown={(e) => {
          const runtime = runtimeRef.current;
          if (!runtime) return;
          e.preventDefault();
          activePointerRef.current = e.pointerId;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          runtime.pointerDown(toStage(e));
        }}
        onPointerMove={(e) => {
          const runtime = runtimeRef.current;
          if (!runtime || activePointerRef.current !== e.pointerId) return;
          runtime.pointerMove(toStage(e));
        }}
        onPointerUp={(e) => {
          const runtime = runtimeRef.current;
          if (!runtime || activePointerRef.current !== e.pointerId) return;
          activePointerRef.current = null;
          try {
            e.currentTarget.releasePointerCapture(e.pointerId);
          } catch {
            // ignore
          }
          runtime.pointerUp(toStage(e));
        }}
        onPointerCancel={(e) => {
          const runtime = runtimeRef.current;
          if (!runtime || activePointerRef.current !== e.pointerId) return;
          activePointerRef.current = null;
          runtime.pointerUp(toStage(e));
        }}
        onContextMenu={(e) => e.preventDefault()}
      />
      {!ready && (
        <div className="pointer-events-none absolute inset-0 z-[500] flex items-center justify-center bg-white/70 text-sm text-neutral-500">
          Загружаем стих…
        </div>
      )}
    </>
  );
}

type EnglishPoemPlayerProps = {
  item: EnPoemHubItem;
  scene: EnPoemSceneDef | null;
  hasPrevNext: boolean;
  onBack: () => void;
  onPrev: () => void;
  onNext: () => void;
  audio: EnPoemAudioApi;
};

export default function EnglishPoemPlayer({
  item,
  scene,
  hasPrevNext,
  onBack,
  onPrev,
  onNext,
  audio,
}: EnglishPoemPlayerProps) {
  const [stage, setStage] = useState<StageProfile>(EN_POEM_STAGES[0]);
  const [profileReady, setProfileReady] = useState(false);
  const [scale, setScale] = useState(0.8);

  useEffect(() => {
    const applyStage = () => {
      const next = pickEnPoemStage(window.innerWidth, window.innerHeight);
      setStage((prev) => (prev.s === next.s ? prev : next));
      setProfileReady(true);
    };
    applyStage();
    window.addEventListener("resize", applyStage);
    window.addEventListener("orientationchange", applyStage);
    return () => {
      window.removeEventListener("resize", applyStage);
      window.removeEventListener("orientationchange", applyStage);
    };
  }, []);

  useEffect(() => {
    const compute = () => {
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      if (coarse) {
        setScale(Math.max(window.innerWidth / stage.w, window.innerHeight / stage.h));
        return;
      }
      const byWidth = (window.innerWidth - 40) / stage.w;
      const byHeight = (window.innerHeight - 205) / stage.h;
      setScale(Math.max(0.2, Math.min(byWidth, byHeight, 1.18)));
    };
    compute();
    window.addEventListener("resize", compute);
    window.addEventListener("orientationchange", compute);
    return () => {
      window.removeEventListener("resize", compute);
      window.removeEventListener("orientationchange", compute);
    };
  }, [stage]);

  const frameW = stage.w * scale;
  const frameH = stage.h * scale;

  return (
    <main className="en-poem-main relative flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="en-poem-glow pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-indigo-500/20"
      />

      <div className="en-poem-shell relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-4 sm:px-6">
        <header className="en-poem-topbar flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Все стихи English Poems"
            className={roundButtonClass + " en-poem-back w-auto gap-2 px-4 text-sm font-medium"}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="en-poem-back-icon h-5 w-5 shrink-0"
            >
              <path d="M19 12H5" />
              <path d="M11 6l-6 6 6 6" />
            </svg>
            <span className="en-poem-back-label">Все стихи</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="en-poem-title mr-1 text-sm text-foreground/55">
              <span className="font-semibold text-foreground/80">{item.titleEn}</span>
              <span className="mx-1.5 text-foreground/30">·</span>
              {item.titleRu}
            </span>
            {hasPrevNext && (
              <div className="en-poem-nav flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Предыдущий стих"
                  className={roundButtonClass + " en-poem-ctrl en-poem-prev p-0"}
                >
                  <img src={EN_POEM_NAV_PREV} alt="" draggable={false} className="en-poem-nav-img" />
                  <span className="en-poem-nav-glyph">‹</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Следующий стих"
                  className={roundButtonClass + " en-poem-ctrl en-poem-next p-0"}
                >
                  <img src={EN_POEM_NAV_NEXT} alt="" draggable={false} className="en-poem-nav-img" />
                  <span className="en-poem-nav-glyph">›</span>
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="en-poem-body flex min-h-0 flex-1 flex-col items-center justify-center gap-3 py-3">
          <div className="en-poem-frame-wrap flex min-h-0 w-full flex-1 items-center justify-center">
            {profileReady && (
              <div
                className="en-poem-frame relative shrink-0 overflow-hidden bg-white"
                style={{ width: frameW, height: frameH }}
                data-scene={item.id}
              >
                <div
                  style={{
                    width: stage.w,
                    height: stage.h,
                    transform: `scale(${scale})`,
                    transformOrigin: "top left",
                  }}
                >
                  {scene ? (
                    <RuntimeStage
                      key={`${scene.id}-${stage.s}`}
                      def={scene}
                      stage={stage}
                      audio={audio}
                    />
                  ) : item.id === "pen" ? (
                    <EnPoemPenScene
                      w={stage.w}
                      h={stage.h}
                      playPoem={audio.playPoem}
                      stopPoem={audio.stopPoem}
                      sfx={audio.sfx}
                    />
                  ) : item.id === "spinner" ? (
                    <EnPoemSpinnerScene w={stage.w} h={stage.h} />
                  ) : (
                    <EnPoemInfoScene w={stage.w} h={stage.h} />
                  )}
                </div>
              </div>
            )}
          </div>

          <p className="en-poem-hint max-w-lg text-center text-xs leading-relaxed text-foreground/45">
            {item.id === "pen"
              ? "Рисуйте пальцем или мышью. Кнопки внизу меняют цвет чернил, нажатие на вторую строчку стиха очищает лист и повторяет озвучку."
              : item.id === "spinner"
                ? "Нажимайте на спиннер — он раскрутится. Маленький спиннер слева сверху меняет игрушку, квадрат — цвет фона, круг — скорость вращения."
                : item.id === "info"
                  ? "Коротко о разделе «English Poems»."
                  : "Нажимайте на героев и предметы — они оживают. Нажмите на вторую строчку стиха, чтобы услышать его ещё раз."}
          </p>
        </div>
      </div>
      <PortraitDeviceOverlay />
    </main>
  );
}
