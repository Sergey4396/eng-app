"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useState } from "react";
import { kidsDictionaryWords, kidsPupilLevel, type KidsWord, type KidsWordCategory } from "@/lib/kidsData";
import { useKidsStore } from "@/lib/kidsStore";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsLevelPicker, KidsShell } from "@/components/kids/KidsShell";

const CATEGORY_LABELS: Record<KidsWordCategory, string> = {
  animals: "Животные",
  clothes: "Одежда",
  food: "Еда",
};

function WordModal({
  words,
  index,
  onClose,
  onSelect,
  playWord,
}: {
  words: KidsWord[];
  index: number;
  onClose: () => void;
  onSelect: (index: number) => void;
  playWord: (url: string) => void;
}) {
  const word = words[index];
  const [imageIndex, setImageIndex] = useState(0);

  const prev = useCallback(() => {
    onSelect((index - 1 + words.length) % words.length);
  }, [index, onSelect, words.length]);
  const next = useCallback(() => {
    onSelect((index + 1) % words.length);
  }, [index, onSelect, words.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, onClose, prev]);

  if (!word) return null;
  const images = word.img.length > 0 ? word.img : [""];
  const img = images[imageIndex % images.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Слово ${word.en}`}
      data-testid="dict-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-[28px] bg-white p-5 text-neutral-900 shadow-2xl sm:p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-500" data-testid="dict-counter">
            {index + 1} / {words.length}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            data-testid="dict-close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-lg text-neutral-600 transition-colors hover:bg-neutral-200"
          >
            ✕
          </button>
        </div>

        <div className="relative mt-3 aspect-square w-full overflow-hidden rounded-3xl border border-neutral-200 bg-white">
          <img
            key={img}
            src={img}
            alt={word.en}
            draggable={false}
            data-testid="dict-image"
            className="h-full w-full animate-[kids-pop_0.25s_ease-out] object-contain p-2"
          />
          <button
            type="button"
            onClick={prev}
            aria-label="Предыдущее слово"
            data-testid="dict-prev"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-2xl text-neutral-700 shadow-md ring-1 ring-black/5 transition-transform hover:scale-105 active:scale-95"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Следующее слово"
            data-testid="dict-next"
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-2xl text-neutral-700 shadow-md ring-1 ring-black/5 transition-transform hover:scale-105 active:scale-95"
          >
            ›
          </button>
        </div>

        <div className="mt-4 text-center">
          <p className="break-words text-3xl font-extrabold leading-tight text-blue-600 sm:text-4xl" data-testid="dict-word-en">
            {word.en}
          </p>
          <p className="mt-1 break-words text-2xl font-bold leading-tight text-neutral-500 sm:text-3xl" data-testid="dict-word-ru">
            {word.ru}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => playWord(word.audio)}
            data-testid="dict-speaker"
            className="flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:bg-emerald-700 active:scale-95"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
            Послушать
          </button>
          <button
            type="button"
            onClick={() => setImageIndex((i) => (i + 1) % images.length)}
            data-testid="dict-next-image"
            className="flex items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 active:scale-95"
          >
            <span aria-hidden="true">🔄</span> Другая картинка
          </button>
        </div>
      </div>
    </div>
  );
}

function KidsDictionaryView({ level }: { level: number }) {
  const pupil = kidsPupilLevel(level);
  const audio = useKidsAudio();
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<"all" | KidsWordCategory>("all");
  const [selected, setSelected] = useState<number | null>(null);

  const allWords = useMemo(() => kidsDictionaryWords(pupil), [pupil]);

  const categories = useMemo(() => {
    const present = new Set<KidsWordCategory>();
    for (const w of allWords) {
      if (w.cat) present.add(w.cat);
    }
    // Порядок как в оригинале: животные, одежда, еда.
    return (["animals", "clothes", "food"] as const).filter((c) => present.has(c));
  }, [allWords]);

  const words = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allWords.filter((w) => {
      if (cat !== "all" && w.cat !== cat) return false;
      if (!q) return true;
      return w.en.toLowerCase().includes(q) || w.ru.toLowerCase().includes(q);
    });
  }, [allWords, cat, query]);

  useEffect(() => {
    if (selected !== null) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [selected]);

  return (
    <KidsShell
      active="dictionary"
      title="Словарь с картинками"
      subtitle={`«${pupil.titleRu}»: ${allWords.length} слов. Нажмите на слово, чтобы увидеть большую картинку, услышать произношение и посмотреть другие картинки.`}
    >
      <div className="mt-6 rounded-[24px] border border-black/5 bg-white/70 p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-white/5">
        <KidsLevelPicker />
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Поиск слова</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск: apple или яблоко…"
              data-testid="dict-search"
              className="w-full rounded-full border border-foreground/15 bg-white px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-foreground/35 focus:border-emerald-500 dark:bg-white/10"
            />
          </label>
          {categories.length > 0 && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Категории">
              {(["all", ...categories] as Array<"all" | KidsWordCategory>).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCat(c)}
                  aria-pressed={cat === c}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    cat === c
                      ? "border-amber-500 bg-amber-400 text-amber-950"
                      : "border-foreground/15 bg-white/70 text-foreground/65 hover:bg-white hover:text-foreground dark:bg-white/5"
                  }`}
                >
                  {c === "all" ? "Все" : CATEGORY_LABELS[c]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {words.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-foreground/15 bg-white/60 px-6 py-12 text-center text-foreground/55">
          Ничего не нашлось. Попробуйте другое слово или сбросьте фильтр.
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5" data-testid="dict-grid">
          {words.map((word, i) => (
            <button
              key={word.en}
              type="button"
              data-testid="dict-word"
              data-en={word.en}
              onClick={() => {
                audio.stopAll();
                setSelected(i);
              }}
              className="group flex flex-col items-center rounded-3xl border border-black/5 bg-white p-3 text-center shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.97] dark:border-white/10"
            >
              <div className="aspect-square w-full overflow-hidden rounded-2xl bg-white">
                <img
                  src={word.img[0]}
                  alt={word.en}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-full object-contain p-1 transition-transform group-hover:scale-105"
                />
              </div>
              <span className="mt-2 max-w-full break-words text-base font-bold leading-tight text-neutral-900">{word.en}</span>
              <span className="mt-0.5 max-w-full break-words text-sm leading-tight text-neutral-500">{word.ru}</span>
            </button>
          ))}
        </div>
      )}

      {selected !== null && words[selected] && (
        <WordModal
          key={words[selected].en}
          words={words}
          index={selected}
          onClose={() => {
            audio.stopAll();
            setSelected(null);
          }}
          onSelect={(i) => {
            audio.stopAll();
            setSelected(i);
          }}
          playWord={audio.playWord}
        />
      )}
    </KidsShell>
  );
}

export default function KidsDictionary() {
  const { level } = useKidsStore();
  // При смене уровня словарь монтируется заново: сбрасываются поиск, фильтр и открытое слово.
  return <KidsDictionaryView key={level} level={level} />;
}
