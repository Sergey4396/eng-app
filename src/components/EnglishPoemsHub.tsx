"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useSyncExternalStore } from "react";
import Link from "next/link";
import EnglishPoemPlayer from "@/components/EnglishPoemPlayer";
import {
  EN_POEM_HUB_ITEMS,
  EN_POEM_SCENES_BY_ID,
  EN_POEM_SCENE_ORDER,
  resolveEnPoemHash,
} from "@/lib/englishPoems";
import { useEnPoemAudio } from "@/hooks/useEnPoemAudio";

function getServerHash(): string | null {
  return null;
}

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function openScene(id: string) {
  window.location.hash = id;
}

function closeScene() {
  window.history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export default function EnglishPoemsHub() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => resolveEnPoemHash(window.location.hash),
    getServerHash,
  );
  const audio = useEnPoemAudio();
  const stopAudio = useCallback(() => {
    audio.stopPoem();
  }, [audio]);

  if (hash) {
    const item = EN_POEM_HUB_ITEMS.find((entry) => entry.id === hash);
    if (item) {
      const scene = item.kind === "scene" ? EN_POEM_SCENES_BY_ID[item.id] ?? null : null;
      const orderIndex = EN_POEM_SCENE_ORDER.indexOf(item.id);
      const hasPrevNext = orderIndex >= 0;
      const prevId = hasPrevNext
        ? EN_POEM_SCENE_ORDER[(orderIndex - 1 + EN_POEM_SCENE_ORDER.length) % EN_POEM_SCENE_ORDER.length]
        : "";
      const nextId = hasPrevNext
        ? EN_POEM_SCENE_ORDER[(orderIndex + 1) % EN_POEM_SCENE_ORDER.length]
        : "";
      return (
        <EnglishPoemPlayer
          key={item.id}
          item={item}
          scene={scene}
          hasPrevNext={hasPrevNext}
          onBack={() => {
            stopAudio();
            closeScene();
          }}
          onPrev={() => {
            stopAudio();
            openScene(prevId);
          }}
          onNext={() => {
            stopAudio();
            openScene(nextId);
          }}
          audio={audio}
        />
      );
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-240px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-sky-400/25 blur-[130px] dark:bg-indigo-500/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
          <Link
            href="/poems"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            Стихи ABC <span aria-hidden="true">→</span>
          </Link>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center py-7">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-600 dark:text-sky-400">
            English Poems
          </p>
          <h1 className="mt-2 text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Стихи на английском
          </h1>
          <p className="mt-3 max-w-xl text-center text-sm leading-relaxed text-foreground/65 sm:text-base">
            25 коротких стихов с картинками и озвучкой — второй сборник рядом со «Стихами ABC».
            Выбирайте слово: внутри живые герои, звуки и анимации. Нажимайте на предметы,
            персонажей и вторую строчку стиха.
          </p>

          <div className="mt-7 grid w-full max-w-3xl grid-cols-3 gap-2.5 sm:grid-cols-4 sm:gap-3 md:grid-cols-6">
            {EN_POEM_HUB_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  stopAudio();
                  openScene(item.id);
                }}
                aria-label={`${item.titleEn} — ${item.titleRu}`}
                className="group flex flex-col items-center gap-1.5 rounded-2xl border border-black/5 bg-white/75 p-2.5 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-md active:scale-95 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
              >
                <img
                  src={item.icon}
                  alt=""
                  draggable={false}
                  className="aspect-square w-full max-w-[84px] object-contain drop-shadow-md transition-transform group-hover:scale-[1.04]"
                />
                <span className="text-[13px] font-semibold leading-tight text-foreground">
                  {item.titleEn}
                </span>
                <span className="text-[11px] leading-tight text-foreground/55">
                  {item.titleRu}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
