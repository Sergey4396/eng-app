"use client";

import Link from "next/link";
import ProgressBar from "@/components/course/ProgressBar";
import { useAuth } from "@/components/AuthProvider";
import type { CourseId } from "@/content/courseTypes";
import { getCourseGroup, getCourseLesson, getDictionaryTopicsForGroup } from "@/lib/course";
import { getCourse } from "@/lib/courses";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";
import {
  SKIP_STEP_ID,
  progressKey,
  useLearningProgress,
} from "@/hooks/useLearningProgress";
import { countMarks, type Confidence } from "@/lib/checklist";

type Choice = {
  value: Confidence;
  label: string;
  activeClass: string;
  idleClass: string;
};

const CHOICES: Choice[] = [
  {
    value: 3,
    label: "Знаю твёрдо",
    activeClass: "border-transparent bg-emerald-600 text-white shadow-sm",
    idleClass:
      "border-foreground/15 text-foreground/70 hover:border-emerald-500/50 hover:bg-emerald-500/10 hover:text-emerald-700 dark:hover:text-emerald-300",
  },
  {
    value: 2,
    label: "Знаю, но не твёрдо",
    activeClass: "border-transparent bg-amber-500 text-white shadow-sm",
    idleClass:
      "border-foreground/15 text-foreground/70 hover:border-amber-500/60 hover:bg-amber-400/10 hover:text-amber-700 dark:hover:text-amber-300",
  },
  {
    value: 1,
    label: "Не знаю",
    activeClass: "border-transparent bg-rose-500 text-white shadow-sm",
    idleClass:
      "border-foreground/15 text-foreground/70 hover:border-rose-500/50 hover:bg-rose-500/10 hover:text-rose-600 dark:hover:text-rose-300",
  },
];

export default function CourseGroupView({ courseId, slug }: { courseId: CourseId; slug: string }) {
  const course = getCourse(courseId);
  const { user } = useAuth();
  const { marks, loaded, setConfidence } = useChecklistProgress();
  const { marks: learnMarks, loaded: learnLoaded } = useLearningProgress();
  const group = getCourseGroup(course, slug);
  const base = `/${course.id}`;

  if (!group) {
    return null;
  }

  const groupIndex = course.groups.findIndex((item) => item.slug === group.slug);
  const prev = course.groups[groupIndex - 1];
  const next = course.groups[groupIndex + 1];

  const counts = countMarks(
    marks,
    group.items.map((item) => item.id),
  );

  // Урок по теме (если уже готов) и прогресс по его практическим заданиям.
  const lesson = getCourseLesson(course, group.slug);
  const dictionaryTopics = getDictionaryTopicsForGroup(course, group.slug);
  let materialTotal = 0;
  let materialDone = 0;
  let materialsSkipped = 0;
  if (lesson) {
    for (const section of lesson.sections) {
      if (learnMarks[progressKey(section.itemId, SKIP_STEP_ID)]) {
        materialsSkipped += 1;
        continue;
      }
      materialTotal += section.tasks.length;
      for (const task of section.tasks) {
        if (learnMarks[progressKey(section.itemId, task.id)]) {
          materialDone += 1;
        }
      }
    }
  }
  const showMaterialsSummary = Boolean(lesson) && (materialTotal > 0 || materialsSkipped > 0);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/15"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex items-center justify-between gap-3">
          <Link
            href={base}
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> Все темы {course.level}
          </Link>
          <span className="text-xs text-foreground/45">
            Тема {groupIndex + 1} из {course.groups.length}
          </span>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень {course.level} · Тема {groupIndex + 1}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{group.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            {group.description}
          </p>

          {lesson && (
            <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-sky-500/25 bg-sky-500/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-sm font-semibold">{lesson.title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-foreground/60">
                  Полный урок по теме: теория с таблицами, аудио, прописи в тетради, интерактивные
                  мини-тесты, упражнения с ответами и план повторения — {lesson.sections.length}{" "}
                  разделов.
                </p>
              </div>
              <Link
                href={`${base}/${group.slug}/lesson/`}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                Начать урок <span aria-hidden="true">→</span>
              </Link>
            </div>
          )}

          <section className="mt-5 rounded-2xl border border-foreground/10 bg-background/80 p-4 backdrop-blur sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-sm font-semibold">
                Отмечено: {counts.marked} из {counts.total}
              </h2>
              <span className="text-xs text-foreground/55">
                Твёрдо: {counts.solid} · Не твёрдо: {counts.soft} · Не знаю: {counts.unknown}
              </span>
            </div>
            <ProgressBar counts={counts} className={`mt-3 ${loaded ? "" : "opacity-50"}`} />

            {showMaterialsSummary && (
              <div className="mt-4 border-t border-foreground/10 pt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-xs text-foreground/60">
                  <span>
                    Урок: выполнено{" "}
                    <span className="font-semibold text-foreground">{materialDone}</span> из{" "}
                    {materialTotal} заданий
                  </span>
                  {materialsSkipped > 0 && <span>Не изучаю разделов: {materialsSkipped}</span>}
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                  <div
                    className="h-full rounded-full bg-sky-500 transition-all"
                    style={{
                      width: `${materialTotal > 0 ? (materialDone / materialTotal) * 100 : 0}%`,
                    }}
                  />
                </div>
                {!learnLoaded && <span className="sr-only">Загружаем прогресс материалов</span>}
              </div>
            )}
          </section>

          {dictionaryTopics.length > 0 && (
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs leading-relaxed text-foreground/55">
              <span>Слова по теме в «Словаре {course.level}»:</span>
              {dictionaryTopics.map((topic, index) => (
                <span key={topic.slug} className="inline-flex items-center gap-2">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-foreground/25">
                      ·
                    </span>
                  )}
                  <Link
                    href={`${base}/dictionary/#topic-${topic.slug}`}
                    className="font-medium text-sky-700 underline decoration-sky-500/30 underline-offset-2 transition-colors hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
                  >
                    {topic.title}{" "}
                    <span className="font-normal text-foreground/40">({topic.words.length})</span>
                  </Link>
                </span>
              ))}
            </p>
          )}

          <ul className="mt-5 flex flex-col gap-3">
            {group.items.map((item, index) => {
              const mark = marks[item.id];
              const cardTone =
                mark === 3
                  ? "border-emerald-500/30 bg-emerald-500/[0.04]"
                  : mark === 2
                    ? "border-amber-500/35 bg-amber-400/[0.05]"
                    : mark === 1
                      ? "border-rose-500/30 bg-rose-500/[0.04]"
                      : "border-foreground/10 bg-background/70";

              return (
                <li
                  key={item.id}
                  className={`rounded-2xl border p-4 transition-colors sm:p-5 ${cardTone}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/5 text-[11px] font-semibold tabular-nums text-foreground/55">
                      {index + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[15px] leading-relaxed sm:text-base">{item.text}</p>
                      {item.example && (
                        <p className="mt-1.5 break-words font-mono text-[13px] leading-relaxed text-foreground/55">
                          {item.example}
                        </p>
                      )}

                      <div
                        className="mt-3 flex flex-wrap gap-2"
                        role="group"
                        aria-label={`Отметка для пункта ${index + 1}`}
                      >
                        {CHOICES.map((choice) => {
                          const active = mark === choice.value;
                          return (
                            <button
                              key={choice.value}
                              type="button"
                              aria-pressed={active}
                              onClick={() =>
                                setConfidence(item.id, active ? null : choice.value)
                              }
                              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:text-[13px] ${
                                active ? choice.activeClass : choice.idleClass
                              }`}
                            >
                              {active ? "✓ " : ""}
                              {choice.label}
                            </button>
                          );
                        })}
                      </div>

                      {lesson && (
                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-foreground/10 pt-3">
                          <Link
                            href={`${base}/${group.slug}/lesson/#${item.id}`}
                            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/30 hover:bg-foreground/[0.06]"
                          >
                            Как выучить <span aria-hidden="true">→</span>
                          </Link>
                          <span className="text-[11px] text-foreground/40">
                            раздел {lesson.sections.findIndex((s) => s.itemId === item.id) + 1} урока
                          </span>
                          {learnMarks[progressKey(item.id, SKIP_STEP_ID)] && (
                            <span className="inline-flex items-center rounded-full border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] font-medium text-foreground/60">
                              Не изучаю — уже знаю
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {loaded && !user && (
            <p className="mt-5 rounded-2xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3 text-xs leading-relaxed text-foreground/55">
              Отметки сохраняются в этом браузере. Чтобы прогресс был доступен на всех
              устройствах,{" "}
              <Link
                href="/"
                className="font-medium text-foreground/80 underline decoration-foreground/30 underline-offset-2 hover:text-foreground"
              >
                войдите в аккаунт
              </Link>{" "}
              — при входе отметки из браузера перенесутся в профиль.
            </p>
          )}

          <nav className="mt-7 flex flex-col gap-3 border-t border-foreground/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
            {prev ? (
              <Link
                href={`${base}/${prev.slug}`}
                className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
              >
                <span aria-hidden="true">←</span> {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link
                href={`${base}/${next.slug}`}
                className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground sm:ml-auto"
              >
                {next.title} <span aria-hidden="true">→</span>
              </Link>
            ) : (
              <span />
            )}
          </nav>
        </div>
      </div>
    </main>
  );
}
