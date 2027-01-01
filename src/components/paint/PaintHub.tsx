"use client";

/* eslint-disable @next/next/no-img-element */

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { PAINT_CATEGORIES, PAINT_PAINTINGS, type PaintCategoryId, type PaintPainting } from "@/lib/paintData";
import { usePaintProgress } from "@/lib/paintStore";
import PaintPlayer from "@/components/paint/PaintPlayer";
import { useState } from "react";

function getServerHash(): string | null {
  return null;
}

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function readPaintingId(hash: string): string | null {
  const id = hash.replace(/^#/, "");
  return PAINT_PAINTINGS.some((p) => p.id === id) ? id : null;
}

function openPainting(id: string) {
  window.location.hash = id;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closePainting() {
  window.history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
  window.scrollTo({ top: 0 });
}

function Catalog({ onOpen }: { onOpen: (id: string) => void }) {
  const [category, setCategory] = useState<PaintCategoryId>("animals");
  const progress = usePaintProgress();
  const paintings = PAINT_PAINTINGS.filter((p) => p.set === category);
  const completedCount = PAINT_PAINTINGS.filter((p) => progress.completed[p.id]).length;
  const activeCat = PAINT_CATEGORIES.find((c) => c.id === category) ?? PAINT_CATEGORIES[0];

  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#fffaf2] text-foreground dark:bg-[#14110d]">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-rose-300/25 blur-[130px] dark:bg-rose-500/10" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[-260px] right-[-160px] h-[520px] w-[620px] rounded-full bg-sky-300/25 blur-[130px] dark:bg-sky-500/10" />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-5 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-white hover:text-foreground dark:bg-white/5 dark:hover:bg-white/10"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
          <span className="rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200" data-testid="paint-done-count">
            Раскрашено: {completedCount} из {PAINT_PAINTINGS.length}
          </span>
        </header>

        <div className="mt-6">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Раскраски</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/60 sm:text-base">
            {PAINT_PAINTINGS.length} раскрасок по английским словам: животные, техника, прилагательные, глаголы и праздники. Выберите цвет, узорную краску и ширину
            кисти, затем ведите мышкой или пальцем по картинке — краска ложится только туда, где вы провели, и не выходит за границы кусочка. Готовую
            картинку можно скачать.
          </p>
        </div>

        {/* Категории */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5" role="tablist" aria-label="Категории раскрасок">
          {PAINT_CATEGORIES.map((cat) => {
            const active = cat.id === category;
            const count = PAINT_PAINTINGS.filter((p) => p.set === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-testid={`paint-cat-${cat.id}`}
                onClick={() => setCategory(cat.id)}
                className={`flex items-center gap-3 rounded-[24px] border p-3 text-left transition-all active:scale-[0.98] ${
                  active
                    ? "border-sky-500 bg-white shadow-[0_14px_34px_-18px_rgba(30,64,175,0.5)] ring-2 ring-sky-200 dark:bg-white/10 dark:ring-sky-500/30"
                    : "border-black/5 bg-white/70 hover:bg-white hover:shadow-md dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
                }`}
              >
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-inner ring-1 ring-black/5">
                  <img src={cat.icon} alt="" draggable={false} className="h-full w-full object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base font-extrabold leading-tight">{cat.titleEn}</span>
                  <span className="mt-0.5 block text-sm leading-tight text-foreground/60">{cat.titleRu}</span>
                  <span className="mt-1 block text-xs font-semibold text-foreground/45">
                    {count} {count === 1 ? "раскраска" : count < 5 ? "раскраски" : "раскрасок"}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Список раскрасок выбранной категории */}
        <div className="mt-5 flex items-center justify-between gap-2">
          <h2 className="text-lg font-bold">
            {activeCat.titleEn} <span className="font-medium text-foreground/50">· {activeCat.titleRu}</span>
          </h2>
          <span className="text-sm text-foreground/50" data-testid="paint-cat-count">{paintings.length} шт.</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" data-testid="paint-grid">
          {paintings.map((p) => {
            const done = Boolean(progress.completed[p.id]);
            const work = progress.works[p.id];
            const started = work && (work.strokes?.length ?? 0) > 0;
            return (
              <button
                key={p.id}
                type="button"
                data-testid={`paint-card-${p.id}`}
                onClick={() => onOpen(p.id)}
                className="group relative flex flex-col overflow-hidden rounded-[24px] border border-black/5 bg-white p-2.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] dark:border-white/10"
              >
                <div className="relative aspect-[3/2] w-full overflow-hidden rounded-2xl bg-white">
                  <img src={p.preview} alt={p.titleEn} draggable={false} loading="lazy" className="h-full w-full object-contain transition-transform group-hover:scale-[1.03]" />
                  {done && (
                    <span className="absolute right-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2 py-0.5 text-[11px] font-bold text-white shadow" data-testid={`paint-done-${p.id}`}>
                      ✓ Готово
                    </span>
                  )}
                  {!done && started && (
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-bold text-amber-950 shadow">
                      В процессе
                    </span>
                  )}
                </div>
                <div className="mt-2 px-1 pb-0.5">
                  <p className="text-base font-extrabold leading-tight text-neutral-900">{p.titleEn}</p>
                  <p className="mt-0.5 text-sm leading-tight text-neutral-500">{p.titleRu}</p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-8 rounded-[24px] border border-black/5 bg-white/60 px-5 py-4 text-sm leading-relaxed text-foreground/60 dark:border-white/10 dark:bg-white/5">
          Как это устроено: у каждой раскраски есть цветовая карта областей и отдельные слои-кусочки. Когда вы начинаете вести кисть внутри кусочка,
          приложение определяет его по цветовой карте, а след кисти обрезает границами этого кусочка — точно так же, как в оригинальном приложении.
          Прогресс сохраняется в этом браузере.
        </p>
      </div>
    </main>
  );
}

export default function PaintHub() {
  const hash = useSyncExternalStore(
    subscribeHash,
    () => readPaintingId(window.location.hash),
    getServerHash,
  );
  if (hash) {
    const painting = PAINT_PAINTINGS.find((p) => p.id === hash) as PaintPainting;
    return <PaintPlayer key={painting.id} painting={painting} onBack={closePainting} />;
  }
  return <Catalog onOpen={openPainting} />;
}
