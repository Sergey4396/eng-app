"use client";

/* eslint-disable @next/next/no-img-element */

import { useSyncExternalStore } from "react";
import Link from "next/link";
import PoemScenePlayer from "@/components/PoemScenePlayer";
import RotateDeviceOverlay from "@/components/RotateDeviceOverlay";
import { POEM_LETTERS } from "@/lib/poems";

function readHashLetter(): string | null {
  const match = /^#([A-Za-z])$/.exec(window.location.hash);
  if (!match) {
    return null;
  }
  const letter = match[1].toUpperCase();
  return POEM_LETTERS.includes(letter) ? letter : null;
}

function getServerLetter(): string | null {
  return null;
}

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function openLetter(letter: string) {
  window.location.hash = letter;
}

function closeLetter() {
  window.history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

export default function PoemsHub() {
  const letter = useSyncExternalStore(subscribeHash, readHashLetter, getServerLetter);

  if (letter) {
    const index = POEM_LETTERS.indexOf(letter);
    const prev = POEM_LETTERS[(index - 1 + POEM_LETTERS.length) % POEM_LETTERS.length];
    const next = POEM_LETTERS[(index + 1) % POEM_LETTERS.length];
    return (
      <PoemScenePlayer
        key={letter}
        letter={letter}
        onBack={closeLetter}
        onPrev={() => openLetter(prev)}
        onNext={() => openLetter(next)}
      />
    );
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-240px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-amber-400/20 blur-[130px] dark:bg-indigo-500/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
        </header>

        <div className="poem-menu flex flex-1 flex-col items-center justify-center py-8">
          <h1 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
            Стихи ABC
          </h1>
          <p className="poem-menu-intro mt-3 max-w-xl text-center text-sm leading-relaxed text-foreground/65 sm:text-base">
            26 коротких английских стихов — по одному на каждую букву алфавита. Выбирайте
            букву: внутри картинки, звуки и анимации. Нажимайте на предметы и персонажей —
            они оживают.
          </p>

          <div className="poem-grid mt-8 grid w-full max-w-2xl grid-cols-4 gap-3 sm:grid-cols-6 sm:gap-4 md:grid-cols-7">
            {POEM_LETTERS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => openLetter(item)}
                aria-label={`Стих на букву ${item}`}
                className="group aspect-square rounded-2xl p-1 transition-transform hover:-translate-y-0.5 hover:scale-[1.04] active:scale-95"
              >
                <img
                  src={`/poems/img/${item}-button.png`}
                  alt={`Буква ${item}`}
                  draggable={false}
                  className="h-full w-full object-contain drop-shadow-md transition-transform"
                />
              </button>
            ))}
          </div>

          <Link
            href="/english-poems"
            className="poem-more mt-8 inline-flex items-center gap-2 rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-foreground/5 hover:text-foreground"
          >
            Второй сборник — English Poems <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
      <RotateDeviceOverlay />
    </main>
  );
}
