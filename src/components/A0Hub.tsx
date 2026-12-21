"use client";

import Link from "next/link";
import A0ProgressBar from "@/components/A0ProgressBar";
import { A0_GROUPS, A0_TOTAL_ITEMS } from "@/content/a0";
import { DICTIONARY_TOPICS, DICTIONARY_TOTAL_WORDS } from "@/content/a0Dictionary";
import { getA0Lesson } from "@/content/a0Lessons";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";
import { countMarks } from "@/lib/checklist";

const ALL_ITEM_IDS = A0_GROUPS.flatMap((group) => group.items.map((item) => item.id));

export default function A0Hub() {
  const { marks, loaded } = useChecklistProgress();
  const totals = countMarks(marks, ALL_ITEM_IDS);
  const dictionarySolid = DICTIONARY_TOPICS.reduce(
    (sum, topic) => sum + topic.words.filter((word) => marks[word.id] === 3).length,
    0,
  );
  const dictionarySoft = DICTIONARY_TOPICS.reduce(
    (sum, topic) => sum + topic.words.filter((word) => marks[word.id] === 2).length,
    0,
  );

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/15"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень A0 · с нуля
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Английский с нуля: что нужно знать на уровне A0
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65 sm:text-base">
            A0 — старт с полного нуля: алфавит, чтение, первые слова и самые простые фразы.
            Здесь {A0_GROUPS.length} тем и {A0_TOTAL_ITEMS} пунктов. Открывай тему и честно
            отмечай каждый пункт: «Знаю твёрдо», «Знаю, но не твёрдо» или «Не знаю». Возвращайся
            к списку, когда что-то подтянется.
          </p>

          <section className="mt-7 rounded-3xl border border-foreground/10 bg-background/80 p-5 shadow-xl shadow-foreground/[0.04] backdrop-blur sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-base font-semibold">Общий прогресс</h2>
              <span className="text-sm text-foreground/60">
                Твёрдо знаю: <span className="font-semibold text-foreground">{totals.solid}</span> из{" "}
                {A0_TOTAL_ITEMS}
              </span>
            </div>

            <A0ProgressBar counts={totals} className={`mt-3 ${loaded ? "" : "opacity-50"}`} />

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground/60">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Знаю твёрдо: {totals.solid}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-amber-400" />
                Знаю, но не твёрдо: {totals.soft}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-rose-400" />
                Не знаю: {totals.unknown}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-foreground/20" />
                Без отметки: {totals.unmarked}
              </span>
            </div>
          </section>

          <Link
            href="/a0/dictionary"
            className="group mt-6 flex flex-col gap-4 rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-5 transition-colors hover:border-sky-500/45 hover:bg-sky-500/[0.09] sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold">Словарь A0</h2>
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:text-sky-300">
                  {DICTIONARY_TOTAL_WORDS} слов · {DICTIONARY_TOPICS.length} тем
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-foreground/60">
                Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не
                твёрдо» или «Не знаю» — и повторяй то, в чём ещё не уверен(а).
              </p>
              <p className="mt-2 text-xs tabular-nums text-foreground/50">
                Знаю твёрдо:{" "}
                <span className="font-semibold text-foreground/75">{dictionarySolid}</span> из{" "}
                {DICTIONARY_TOTAL_WORDS} · знаю, но не твёрдо:{" "}
                <span className="font-semibold text-foreground/75">{dictionarySoft}</span>
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity group-hover:opacity-85">
              Открыть словарь <span aria-hidden="true">→</span>
            </span>
          </Link>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {A0_GROUPS.map((group, index) => {
              const counts = countMarks(
                marks,
                group.items.map((item) => item.id),
              );
              return (
                <Link
                  key={group.slug}
                  href={`/a0/${group.slug}`}
                  className="group flex flex-col rounded-2xl border border-foreground/10 bg-background/70 p-5 transition-colors hover:border-foreground/25 hover:bg-foreground/[0.03]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-xs font-semibold tabular-nums text-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {getA0Lesson(group.slug) && (
                        <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:text-sky-300">
                          Урок
                        </span>
                      )}
                      <span className="text-xs text-foreground/45">
                        {group.items.length} пунктов
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-3 text-lg font-semibold tracking-tight">{group.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/60">
                    {group.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <A0ProgressBar counts={counts} className="h-1.5" />
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="text-foreground/50">
                        {counts.marked > 0
                          ? `Твёрдо: ${counts.solid} · Не твёрдо: ${counts.soft}`
                          : "Ещё не отмечено"}
                      </span>
                      <span className="font-medium text-foreground/70 transition-transform group-hover:translate-x-0.5">
                        Открыть →
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          <p className="mt-6 text-xs leading-relaxed text-foreground/45">
            Отметки сохраняются автоматически: у гостей — в этом браузере, а если вы вошли в
            аккаунт — в профиле, и тогда прогресс виден на всех устройствах. Нажмите на выбранный
            вариант ещё раз, чтобы снять отметку.
          </p>
        </div>
      </div>
    </main>
  );
}
