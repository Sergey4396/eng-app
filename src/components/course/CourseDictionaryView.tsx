"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import SpeakerIcon from "@/components/SpeakerIcon";
import type {
  CourseId,
  DictionaryTopic,
  DictionaryWord,
} from "@/content/courseTypes";
import { getCourse } from "@/lib/courses";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";
import type { ChecklistMarks, Confidence } from "@/lib/checklist";
import { speakWord } from "@/lib/speak";

// Три уровня уверенности, как в чек-листе: 3 — знаю твёрдо, 2 — знаю, но не твёрдо, 1 — не знаю.
type Filter = "all" | "solid" | "soft" | "unknown" | "unmarked";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "Все" },
  { value: "solid", label: "Знаю твёрдо" },
  { value: "soft", label: "Знаю, но не твёрдо" },
  { value: "unknown", label: "Не знаю" },
  { value: "unmarked", label: "Без отметки" },
];

type WordStatus = "solid" | "soft" | "unknown" | "unmarked";

function getWordStatus(marks: ChecklistMarks, id: string): WordStatus {
  const value = marks[id];
  if (value === 3) {
    return "solid";
  }
  if (value === 2) {
    return "soft";
  }
  if (value === 1) {
    return "unknown";
  }
  return "unmarked";
}

function normalize(text: string): string {
  return text.toLowerCase().replace(/ё/g, "е");
}

function countTopic(topic: DictionaryTopic, marks: ChecklistMarks) {
  let solid = 0;
  let soft = 0;
  let unknown = 0;
  for (const item of topic.words) {
    const status = getWordStatus(marks, item.id);
    if (status === "solid") {
      solid += 1;
    } else if (status === "soft") {
      soft += 1;
    } else if (status === "unknown") {
      unknown += 1;
    }
  }
  return { solid, soft, unknown, total: topic.words.length };
}

function WordCard({
  word,
  status,
  onMark,
}: {
  word: DictionaryWord;
  status: WordStatus;
  onMark: (value: Confidence | null) => void;
}) {
  const solid = status === "solid";
  const soft = status === "soft";
  const unknown = status === "unknown";
  const tone = solid
    ? "border-emerald-500/30 bg-emerald-500/[0.04]"
    : soft
      ? "border-amber-500/35 bg-amber-400/[0.05]"
      : unknown
        ? "border-rose-500/30 bg-rose-500/[0.04]"
        : "border-foreground/10 bg-background/70";

  return (
    <li className={`rounded-xl border p-3.5 transition-colors ${tone}`}>
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <div className="min-w-[13rem] flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="text-base font-semibold tracking-tight text-foreground">
              {word.word}
            </span>
            <span className="font-mono text-xs text-foreground/50">{word.ipa}</span>
            <button
              type="button"
              onClick={() => speakWord(word.word)}
              aria-label={`Произнести: ${word.word}`}
              title={`Произнести: ${word.word}`}
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground/70 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
            >
              <SpeakerIcon />
            </button>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-foreground/75">{word.ru}</p>
          {word.note && (
            <p className="mt-1 text-xs leading-relaxed text-foreground/45">{word.note}</p>
          )}
        </div>

        <div
          className="flex max-w-full flex-wrap items-center gap-1.5"
          role="group"
          aria-label={`Отметка для слова «${word.word}»`}
        >
          <button
            type="button"
            aria-pressed={solid}
            aria-label={`${word.word}: знаю твёрдо`}
            onClick={() => onMark(solid ? null : 3)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              solid
                ? "border-transparent bg-emerald-600 text-white shadow-sm"
                : "border-foreground/15 text-foreground/70 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300"
            }`}
          >
            {solid ? "✓ " : ""}Знаю твёрдо
          </button>
          <button
            type="button"
            aria-pressed={soft}
            aria-label={`${word.word}: знаю, но не твёрдо`}
            onClick={() => onMark(soft ? null : 2)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              soft
                ? "border-transparent bg-amber-500 text-white shadow-sm"
                : "border-foreground/15 text-foreground/70 hover:border-amber-500/60 hover:bg-amber-400/10 hover:text-amber-700 dark:hover:text-amber-300"
            }`}
          >
            {soft ? "✓ " : ""}Знаю, но не твёрдо
          </button>
          <button
            type="button"
            aria-pressed={unknown}
            aria-label={`${word.word}: не знаю`}
            onClick={() => onMark(unknown ? null : 1)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              unknown
                ? "border-transparent bg-rose-500 text-white shadow-sm"
                : "border-foreground/15 text-foreground/70 hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-300"
            }`}
          >
            {unknown ? "✕ " : ""}Не знаю
          </button>
        </div>
      </div>

      <div className="mt-2.5 flex items-start gap-2 border-t border-foreground/10 pt-2.5">
        <div className="min-w-0 flex-1">
          <p className="text-sm leading-relaxed text-foreground/70">{word.example}</p>
          <p className="mt-0.5 text-xs leading-relaxed text-foreground/45">{word.exampleRu}</p>
        </div>
        <button
          type="button"
          onClick={() => speakWord(word.example)}
          aria-label={`Произнести пример: ${word.example}`}
          title="Произнести пример"
          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground/60 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
        >
          <SpeakerIcon />
        </button>
      </div>
    </li>
  );
}

export default function CourseDictionaryView({ courseId }: { courseId: CourseId }) {
  const course = getCourse(courseId);
  const DICTIONARY_TOPICS = course.dictionaryTopics;
  const DICTIONARY_TOTAL_WORDS = course.dictionaryTotalWords;
  const base = `/${course.id}`;
  const { user } = useAuth();
  const { marks, loaded, setConfidence } = useChecklistProgress();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const stats = useMemo(() => {
    let solid = 0;
    let soft = 0;
    let unknown = 0;
    for (const topic of DICTIONARY_TOPICS) {
      for (const item of topic.words) {
        const status = getWordStatus(marks, item.id);
        if (status === "solid") {
          solid += 1;
        } else if (status === "soft") {
          soft += 1;
        } else if (status === "unknown") {
          unknown += 1;
        }
      }
    }
    return {
      solid,
      soft,
      unknown,
      unmarked: DICTIONARY_TOTAL_WORDS - solid - soft - unknown,
    };
  }, [marks, DICTIONARY_TOPICS, DICTIONARY_TOTAL_WORDS]);

  const normalizedQuery = normalize(query.trim());

  const visibleTopics = useMemo(() => {
    const result: { topic: DictionaryTopic; words: DictionaryWord[] }[] = [];
    for (const topic of DICTIONARY_TOPICS) {
      const words = topic.words.filter((item) => {
        const status = getWordStatus(marks, item.id);
        if (filter !== "all" && status !== filter) {
          return false;
        }
        if (!normalizedQuery) {
          return true;
        }
        return [item.word, item.ipa, item.ru, item.note ?? ""].some((field) =>
          normalize(field).includes(normalizedQuery),
        );
      });
      if (words.length > 0) {
        result.push({ topic, words });
      }
    }
    return result;
  }, [filter, marks, normalizedQuery, DICTIONARY_TOPICS]);

  const visibleCount = visibleTopics.reduce((sum, item) => sum + item.words.length, 0);
  const hasActiveFilter = filter !== "all" || normalizedQuery.length > 0;
  const solidPercent = Math.round((stats.solid / DICTIONARY_TOTAL_WORDS) * 100);
  const filterCounts: Record<Filter, number> = {
    all: DICTIONARY_TOTAL_WORDS,
    solid: stats.solid,
    soft: stats.soft,
    unknown: stats.unknown,
    unmarked: stats.unmarked,
  };

  function resetFilters() {
    setQuery("");
    setFilter("all");
  }

  return (
    <main className="relative flex min-h-screen flex-col bg-background text-foreground">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/15" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={base}
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> Все темы {course.level}
          </Link>
          <Link
            href="/"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            На главную
          </Link>
        </header>

        <div className="pt-8 sm:pt-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень {course.level} · Словарь · {DICTIONARY_TOTAL_WORDS} слов
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">Словарь {course.level}</h1>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65 sm:text-base">
            {course.dictionary.intro}
          </p>

        </div>

        <div className="sticky top-0 z-20 -mx-5 mt-6 border-y border-foreground/10 bg-background/90 px-5 py-3 backdrop-blur sm:-mx-6 sm:mt-7 sm:px-6">
          <div className="flex flex-col gap-2.5">
            <div className="relative">
              <label htmlFor="dictionary-search" className="sr-only">
                Поиск по словарю
              </label>
              <input
                id="dictionary-search"
                type="text"
                inputMode="search"
                autoComplete="off"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Поиск: слово, перевод или подсказка…"
                className="w-full rounded-full border border-foreground/15 bg-background/80 py-2 pl-4 pr-10 text-sm outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/35"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Очистить поиск"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-foreground/45 transition-colors hover:text-foreground"
                >
                  ✕
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex flex-wrap gap-1.5"
                role="group"
                aria-label="Фильтр по отметкам"
              >
                {FILTERS.map((item) => {
                  const active = filter === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(item.value)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? "border-transparent bg-foreground text-background"
                          : "border-foreground/15 text-foreground/65 hover:border-foreground/35 hover:text-foreground"
                      }`}
                    >
                      {item.label}{" "}
                      <span className="tabular-nums opacity-70">{filterCounts[item.value]}</span>
                    </button>
                  );
                })}
              </div>
              <span className="text-xs tabular-nums text-foreground/50" aria-live="polite">
                {hasActiveFilter
                  ? `Найдено: ${visibleCount} из ${DICTIONARY_TOTAL_WORDS}`
                  : `Слов: ${DICTIONARY_TOTAL_WORDS}`}
              </span>
            </div>
          </div>
        </div>

        <section className="mt-5 rounded-2xl border border-foreground/10 bg-background/80 p-4 backdrop-blur sm:p-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h2 className="text-sm font-semibold">
              Знаю твёрдо: <span className="tabular-nums">{stats.solid}</span> из{" "}
              {DICTIONARY_TOTAL_WORDS}
            </h2>
            <span className="text-xs tabular-nums text-foreground/55">{solidPercent}%</span>
          </div>
          <div
            className="mt-3 flex h-2 w-full overflow-hidden rounded-full bg-foreground/10"
            role="img"
            aria-label={`Знаю твёрдо: ${stats.solid}, знаю, но не твёрдо: ${stats.soft}, не знаю: ${stats.unknown}, без отметки: ${stats.unmarked} из ${DICTIONARY_TOTAL_WORDS}`}
          >
            <span
              className={`h-full bg-emerald-500 transition-all ${loaded ? "" : "opacity-50"}`}
              style={{ width: `${(stats.solid / DICTIONARY_TOTAL_WORDS) * 100}%` }}
            />
            <span
              className="h-full bg-amber-400 transition-all"
              style={{ width: `${(stats.soft / DICTIONARY_TOTAL_WORDS) * 100}%` }}
            />
            <span
              className="h-full bg-rose-400 transition-all"
              style={{ width: `${(stats.unknown / DICTIONARY_TOTAL_WORDS) * 100}%` }}
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground/60">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Знаю твёрдо: {stats.solid}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Знаю, но не твёрдо: {stats.soft}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-400" />
              Не знаю: {stats.unknown}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-foreground/20" />
              Без отметки: {stats.unmarked}
            </span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-foreground/50">
            Нажми 🔊 рядом со словом или примером, чтобы услышать произношение. Отмечай «Знаю
            твёрдо», «Знаю, но не твёрдо» или «Не знаю»: если слово узнаёшь, но сомневаешься в
            написании или произношении, выбирай «Знаю, но не твёрдо». Слова с отметками «Не знаю»
            и «Знаю, но не твёрдо» удобно повторять через фильтр. Нажми на выбранную отметку ещё
            раз, чтобы её снять.
          </p>
        </section>

        {visibleTopics.length > 0 && (
          <nav aria-label="Темы словаря" className="mt-4 flex flex-wrap gap-2">
            {visibleTopics.map(({ topic }) => {
              const topicNumber = DICTIONARY_TOPICS.findIndex((item) => item.slug === topic.slug) + 1;
              return (
                <a
                  key={topic.slug}
                  href={`#topic-${topic.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/70 px-3 py-1.5 text-xs text-foreground/65 transition-colors hover:border-foreground/30 hover:text-foreground"
                >
                  <span className="font-semibold tabular-nums text-foreground/45">{topicNumber}</span>
                  {topic.title}
                </a>
              );
            })}
          </nav>
        )}

        {visibleTopics.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-foreground/15 bg-foreground/[0.02] p-5 text-sm leading-relaxed text-foreground/65">
            {filter === "unknown" && !normalizedQuery && stats.unknown === 0 ? (
              <>
                Слов с отметкой «Не знаю» пока нет. Отмечай так слова, которые ещё не запомнил(а),
                — они появятся здесь для повторения.
              </>
            ) : filter === "soft" && !normalizedQuery && stats.soft === 0 ? (
              <>
                Слов с отметкой «Знаю, но не твёрдо» пока нет. Отмечай так слова, которые узнаёшь,
                но пока не уверен(а) в переводе, написании или произношении, — они появятся здесь
                для повторения.
              </>
            ) : filter === "solid" && !normalizedQuery && stats.solid === 0 ? (
              <>
                Слов с отметкой «Знаю твёрдо» пока нет. Отмечай так слова, которые знаешь уверенно —
                и в переводе, и в написании, и в произношении.
              </>
            ) : filter === "unmarked" && !normalizedQuery && stats.unmarked === 0 ? (
              <>У всех слов уже есть отметка — без отметки ничего не осталось.</>
            ) : (
              <>
                Ничего не найдено
                {normalizedQuery ? ` по запросу «${query.trim()}»` : ""}. Попробуй изменить запрос
                или сбросить фильтр.
              </>
            )}
            <div className="mt-3">
              <button
                type="button"
                onClick={resetFilters}
                className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
              >
                Сбросить фильтр
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 flex flex-col gap-6 sm:gap-8">
            {visibleTopics.map(({ topic, words }) => {
              const topicIndex = DICTIONARY_TOPICS.findIndex((item) => item.slug === topic.slug);
              const topicCounts = countTopic(topic, marks);
              const allSolid = topicCounts.solid === topicCounts.total;
              return (
                <section
                  key={topic.slug}
                  id={`topic-${topic.slug}`}
                  className="scroll-mt-56 rounded-3xl border border-foreground/10 bg-background/80 p-4 shadow-lg shadow-foreground/[0.03] backdrop-blur sm:scroll-mt-48 sm:p-6 lg:scroll-mt-40"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-foreground/45">
                        Тема {topicIndex + 1} из {DICTIONARY_TOPICS.length}
                      </span>
                      <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                        {topic.title}
                      </h2>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums ${
                        allSolid
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "bg-foreground/5 text-foreground/55"
                      }`}
                    >
                      Твёрдо: {topicCounts.solid}/{topicCounts.total}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-foreground/60">
                    {topic.description}
                  </p>

                  <ul className="mt-4 flex flex-col gap-2.5">
                    {words.map((item) => (
                      <WordCard
                        key={item.id}
                        word={item}
                        status={getWordStatus(marks, item.id)}
                        onMark={(value) => setConfidence(item.id, value)}
                      />
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}

        {loaded && !user && (
          <p className="mt-6 rounded-2xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3 text-xs leading-relaxed text-foreground/55">
            Отметки сохраняются в этом браузере. Чтобы прогресс был доступен на всех устройствах,{" "}
            <Link
              href="/"
              className="font-medium text-foreground/80 underline decoration-foreground/30 underline-offset-2 hover:text-foreground"
            >
              войдите в аккаунт
            </Link>{" "}
            — при входе отметки из браузера перенесутся в профиль.
          </p>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-foreground/10 pt-5">
          <Link
            href={base}
            className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> Все темы {course.level}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
          >
            На главную <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
