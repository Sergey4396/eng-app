"use client";

import Link from "next/link";
import A0ProgressBar from "@/components/A0ProgressBar";
import { A0_GROUPS, A0_TOTAL_ITEMS } from "@/content/a0";
import { DICTIONARY_TOPICS, DICTIONARY_TOTAL_WORDS } from "@/content/a0Dictionary";
import { getA0Lesson } from "@/content/a0Lessons";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import { getA0ContinueTarget, getA0CourseProgress } from "@/lib/a0CourseProgress";
import { A0_FINAL_TEST_LENGTH } from "@/lib/a0FinalTest";
import { countMarks } from "@/lib/checklist";

export default function A0Hub() {
  const { marks, loaded } = useChecklistProgress();
  const { marks: learnMarks, loaded: learnLoaded } = useLearningProgress();
  const progress = getA0CourseProgress(marks, learnMarks);
  const continueTarget = getA0ContinueTarget(marks, learnMarks, progress);
  const lessonsPercent =
    progress.lessons.totalTasks > 0
      ? (progress.lessons.doneTasks / progress.lessons.totalTasks) * 100
      : 0;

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
              <h2 className="text-base font-semibold">Общий прогресс курса</h2>
              <span className="text-xs text-foreground/50">чек-лист · уроки · словарь</span>
            </div>

            <div className="mt-5 flex flex-col gap-5">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-sm font-medium">Чек-лист</h3>
                  <span className="text-sm text-foreground/60">
                    Твёрдо знаю:{" "}
                    <span className="font-semibold text-foreground">
                      {progress.checklist.solid}
                    </span>{" "}
                    из {progress.checklist.total}
                  </span>
                </div>
                <A0ProgressBar
                  counts={progress.checklist}
                  className={`mt-2 h-1.5 ${loaded ? "" : "opacity-50"}`}
                />
                <p className="mt-1.5 text-xs tabular-nums text-foreground/50">
                  Знаю, но не твёрдо: {progress.checklist.soft} · не знаю:{" "}
                  {progress.checklist.unknown} · без отметки: {progress.checklist.unmarked}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-sm font-medium">Уроки</h3>
                  <span className="text-sm text-foreground/60">
                    Выполнено:{" "}
                    <span className="font-semibold text-foreground">
                      {progress.lessons.doneTasks}
                    </span>{" "}
                    из {progress.lessons.totalTasks} заданий
                  </span>
                </div>
                <div
                  className={`mt-2 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10 ${
                    learnLoaded ? "" : "opacity-50"
                  }`}
                  role="img"
                  aria-label={`Выполнено заданий уроков: ${progress.lessons.doneTasks} из ${progress.lessons.totalTasks}`}
                >
                  <span
                    className="block h-full rounded-full bg-sky-500 transition-all"
                    style={{ width: `${lessonsPercent}%` }}
                  />
                </div>
                <p className="mt-1.5 text-xs tabular-nums text-foreground/50">
                  {progress.lessons.lessonsCount} уроков · {progress.lessons.sectionsCount}{" "}
                  разделов
                  {progress.lessons.skippedSections > 0
                    ? ` · не изучаю разделов: ${progress.lessons.skippedSections}`
                    : ""}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <h3 className="text-sm font-medium">Словарь</h3>
                  <span className="text-sm text-foreground/60">
                    Знаю твёрдо:{" "}
                    <span className="font-semibold text-foreground">
                      {progress.dictionary.solid}
                    </span>{" "}
                    из {progress.dictionary.total}
                  </span>
                </div>
                <div
                  className="mt-2 flex h-1.5 w-full overflow-hidden rounded-full bg-foreground/10"
                  role="img"
                  aria-label={`Словарь: знаю твёрдо ${progress.dictionary.solid}, знаю, но не твёрдо ${progress.dictionary.soft}, не знаю ${progress.dictionary.unknown}, без отметки ${progress.dictionary.unmarked} из ${progress.dictionary.total}`}
                >
                  <span
                    className={`h-full bg-emerald-500 transition-all ${loaded ? "" : "opacity-50"}`}
                    style={{
                      width: `${(progress.dictionary.solid / progress.dictionary.total) * 100}%`,
                    }}
                  />
                  <span
                    className="h-full bg-amber-400 transition-all"
                    style={{
                      width: `${(progress.dictionary.soft / progress.dictionary.total) * 100}%`,
                    }}
                  />
                  <span
                    className="h-full bg-rose-400 transition-all"
                    style={{
                      width: `${(progress.dictionary.unknown / progress.dictionary.total) * 100}%`,
                    }}
                  />
                </div>
                <p className="mt-1.5 text-xs tabular-nums text-foreground/50">
                  Знаю, но не твёрдо: {progress.dictionary.soft} · не знаю:{" "}
                  {progress.dictionary.unknown} · без отметки: {progress.dictionary.unmarked}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-foreground/10 pt-4">
              {continueTarget ? (
                <Link
                  href={continueTarget.href}
                  className="group flex flex-col gap-3 rounded-2xl bg-foreground px-4 py-3.5 text-background transition-opacity hover:opacity-90 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                >
                  <span className="min-w-0">
                    <span className="block text-[11px] font-medium uppercase tracking-wider text-background/60">
                      {continueTarget.eyebrow}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold leading-snug sm:text-base">
                      {continueTarget.title}
                    </span>
                    <span className="mt-0.5 block text-xs leading-relaxed text-background/70">
                      {continueTarget.subtitle}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium">
                    Продолжить{" "}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </span>
                </Link>
              ) : (
                <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-3.5 text-sm font-medium text-emerald-800 dark:text-emerald-200">
                  Курс A0 пройден: все уроки, словарь и чек-лист — на твёрдую. Отличная работа!
                </div>
              )}
            </div>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href="/a0/test"
              className="group flex flex-col rounded-2xl border border-violet-500/25 bg-violet-500/[0.06] p-5 transition-colors hover:border-violet-500/45 hover:bg-violet-500/[0.09]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">Итоговый тест A0</h2>
                <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
                  {A0_FINAL_TEST_LENGTH} вопросов
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">
                Случайные вопросы из всех {A0_GROUPS.length} уроков: результат по темам и разбор
                ошибок. Вопросы и варианты каждый раз новые.
              </p>
              <span className="mt-auto pt-4 text-sm font-medium text-foreground/70 transition-transform group-hover:translate-x-0.5">
                Пройти тест →
              </span>
            </Link>

            <Link
              href="/a0/dictionary"
              className="group flex flex-col rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-5 transition-colors hover:border-sky-500/45 hover:bg-sky-500/[0.09]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">Словарь A0</h2>
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:text-sky-300">
                  {DICTIONARY_TOTAL_WORDS} слов · {DICTIONARY_TOPICS.length} тем
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">
                Слово, транскрипция, перевод, пример и озвучка. Отмечай «Знаю твёрдо», «Знаю, но не
                твёрдо» или «Не знаю» и повторяй то, в чём ещё не уверен(а).
              </p>
              <span className="mt-auto pt-4 text-sm font-medium text-foreground/70 transition-transform group-hover:translate-x-0.5">
                Открыть словарь →
              </span>
            </Link>
          </div>

          <div className="mt-8 flex items-baseline justify-between gap-3">
            <h2 className="text-base font-semibold">Темы курса</h2>
            <span className="text-xs text-foreground/50">
              {A0_GROUPS.length} тем · {A0_TOTAL_ITEMS} пунктов
            </span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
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

                  <h3 className="mt-3 text-lg font-semibold tracking-tight">{group.title}</h3>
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
            Отметки чек-листа и словаря, а также выполненные задания уроков сохраняются
            автоматически: у гостей — в этом браузере, а если вы вошли в аккаунт — в профиле, и
            тогда прогресс виден на всех устройствах. Нажмите на выбранный вариант ещё раз, чтобы
            снять отметку.
          </p>
        </div>
      </div>
    </main>
  );
}
