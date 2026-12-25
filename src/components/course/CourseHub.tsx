"use client";

import Link from "next/link";
import ProgressBar from "@/components/course/ProgressBar";
import { formatTemplate, type CourseId } from "@/content/courseTypes";
import { getCourse } from "@/lib/courses";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";
import { useLearningProgress } from "@/hooks/useLearningProgress";
import {
  FINAL_TEST_LENGTH,
  getCourseContinueTarget,
  getCourseProgress,
} from "@/lib/course";
import { countMarks } from "@/lib/checklist";

export default function CourseHub({ courseId }: { courseId: CourseId }) {
  const course = getCourse(courseId);
  const { marks, loaded } = useChecklistProgress();
  const { marks: learnMarks, loaded: learnLoaded } = useLearningProgress();
  const progress = getCourseProgress(course, marks, learnMarks);
  const continueTarget = getCourseContinueTarget(course, marks, learnMarks, progress);
  const lessonsPercent =
    progress.lessons.totalTasks > 0
      ? (progress.lessons.doneTasks / progress.lessons.totalTasks) * 100
      : 0;
  const base = `/${course.id}`;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/15"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
          <span className="flex flex-wrap items-center gap-3">
            {course.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-foreground/50 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </span>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            {course.hub.eyebrow}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {course.hub.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65 sm:text-base">
            {formatTemplate(course.hub.intro, { groups: course.groups.length, items: course.totalItems })}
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
                <ProgressBar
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
                  {course.hub.completeMessage}
                </div>
              )}
            </div>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Link
              href={`${base}/test`}
              className="group flex flex-col rounded-2xl border border-violet-500/25 bg-violet-500/[0.06] p-5 transition-colors hover:border-violet-500/45 hover:bg-violet-500/[0.09]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">{course.finalTest.title}</h2>
                <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-2 py-0.5 text-[10px] font-medium text-violet-700 dark:text-violet-300">
                  {FINAL_TEST_LENGTH} вопросов
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">
                {formatTemplate(course.hub.finalTestCardText, { lessons: course.groups.length })}
              </p>
              <span className="mt-auto pt-4 text-sm font-medium text-foreground/70 transition-transform group-hover:translate-x-0.5">
                Пройти тест →
              </span>
            </Link>

            <Link
              href={`${base}/dictionary`}
              className="group flex flex-col rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-5 transition-colors hover:border-sky-500/45 hover:bg-sky-500/[0.09]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-semibold">Словарь {course.level}</h2>
                <span className="rounded-full border border-sky-500/25 bg-sky-500/10 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:text-sky-300">
                  {course.dictionaryTotalWords} слов · {course.dictionaryTopics.length} тем
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/60">
                {course.hub.dictionaryCardText}
              </p>
              <span className="mt-auto pt-4 text-sm font-medium text-foreground/70 transition-transform group-hover:translate-x-0.5">
                Открыть словарь →
              </span>
            </Link>
          </div>

          <div className="mt-8 flex items-baseline justify-between gap-3">
            <h2 className="text-base font-semibold">Темы курса</h2>
            <span className="text-xs text-foreground/50">
              {course.groups.length} тем · {course.totalItems} пунктов
            </span>
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {course.groups.map((group, index) => {
              const counts = countMarks(
                marks,
                group.items.map((item) => item.id),
              );
              return (
                <Link
                  key={group.slug}
                  href={`${base}/${group.slug}`}
                  className="group flex flex-col rounded-2xl border border-foreground/10 bg-background/70 p-5 transition-colors hover:border-foreground/25 hover:bg-foreground/[0.03]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-xs font-semibold tabular-nums text-foreground/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {course.lessons[group.slug] && (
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
                    <ProgressBar counts={counts} className="h-1.5" />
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
