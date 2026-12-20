"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import {
  getA0Lesson,
  type LessonBlock,
  type LessonQuizQuestion,
  type LessonTableRow,
  type LessonTask,
  type LessonTaskKind,
} from "@/content/a0Lessons";
import {
  SKIP_STEP_ID,
  progressKey,
  useLearningProgress,
} from "@/hooks/useLearningProgress";

const TASK_KIND_META: Record<LessonTaskKind, { label: string; className: string }> = {
  listen: {
    label: "Аудирование",
    className: "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300",
  },
  speak: {
    label: "Говорение",
    className: "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300",
  },
  write: {
    label: "Письмо",
    className: "border-amber-500/30 bg-amber-400/10 text-amber-700 dark:text-amber-300",
  },
  check: {
    label: "Самопроверка",
    className: "border-teal-500/25 bg-teal-500/10 text-teal-700 dark:text-teal-300",
  },
  repeat: {
    label: "Повторение",
    className: "border-foreground/15 bg-foreground/5 text-foreground/65",
  },
  teacher: {
    label: "С преподавателем",
    className: "border-rose-500/25 bg-rose-500/10 text-rose-600 dark:text-rose-300",
  },
};

function speakWord(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return;
  }
  try {
    const synth = window.speechSynthesis;
    synth.cancel();
    // Одиночные заглавные буквы многие голоса читают как «capital A», поэтому отправляем их в нижнем регистре.
    const spokenText = /^[A-Za-z]$/.test(text) ? text.toLowerCase() : text;
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    const voices = synth.getVoices();
    const english =
      voices.find((voice) => voice.lang === "en-US" && /Google|Samantha|Alex|Daniel/i.test(voice.name)) ??
      voices.find((voice) => voice.lang.startsWith("en-US")) ??
      voices.find((voice) => voice.lang.startsWith("en"));
    if (english) {
      utterance.voice = english;
    }
    synth.speak(utterance);
  } catch {
    // озвучка не критична — текст и транскрипция остаются на экране
  }
}

function SpeakerIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M11 5 6 9H2v6h4l5 4V5z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7" />
      <path d="M18.5 5.5a9 9 0 0 1 0 13" />
    </svg>
  );
}

function LessonTable({
  headers,
  rows,
}: {
  headers: string[];
  rows: LessonTableRow[];
}) {
  const hasAudio = rows.some((row) => row.audio && row.audio.length > 0);

  return (
    <div className="overflow-x-auto rounded-xl border border-foreground/10">
      <table className="w-full min-w-[520px] border-collapse text-left text-sm">
        <thead>
          <tr className="bg-foreground/[0.04] text-xs text-foreground/55">
            {headers.map((header, index) => (
              <th key={index} className="whitespace-nowrap px-3 py-2 font-medium">
                {header}
              </th>
            ))}
            {hasAudio && (
              <th className="px-3 py-2 text-right font-medium" aria-label="Озвучка">
                🔊
              </th>
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-foreground/10 align-top">
              {row.cells.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className={`px-3 py-2 leading-relaxed ${
                    cellIndex === 0 ? "font-semibold text-foreground" : "text-foreground/75"
                  }`}
                >
                  {cell}
                </td>
              ))}
              {hasAudio && (
                <td className="whitespace-nowrap px-3 py-2 text-right">
                  <span className="inline-flex gap-1">
                    {(row.audio ?? []).map((word, wordIndex) => (
                      <button
                        key={wordIndex}
                        type="button"
                        title={word}
                        onClick={() => speakWord(word)}
                        aria-label={`Произнести: ${word}`}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-foreground/15 bg-background text-foreground/70 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
                      >
                        <SpeakerIcon />
                      </button>
                    ))}
                  </span>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function LessonQuiz({
  title = "Проверь себя",
  questions,
}: {
  title?: string;
  questions: LessonQuizQuestion[];
}) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (sum, question, index) => sum + (answers[index] === question.correct ? 1 : 0),
    0,
  );

  return (
    <div className="rounded-2xl border border-teal-500/25 bg-teal-500/[0.04] p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="flex items-center gap-3">
          <span className="text-xs tabular-nums text-foreground/55">
            Отвечено: {answeredCount}/{questions.length} · Верно: {correctCount}
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="text-xs font-medium text-teal-700 underline decoration-teal-500/30 underline-offset-2 transition-colors hover:text-teal-800 dark:text-teal-300 dark:hover:text-teal-200"
            >
              Пройти заново
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-2.5">
        {questions.map((question, index) => {
          const chosen = answers[index];
          const answered = chosen !== undefined;
          const chosenCorrect = chosen === question.correct;

          return (
            <div
              key={index}
              className="rounded-xl border border-foreground/10 bg-background/70 p-3.5"
            >
              <p className="text-sm font-medium leading-relaxed">
                <span className="mr-1.5 text-foreground/40">{index + 1}.</span>
                {question.prompt}
              </p>
              <div className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                {question.options.map((option, optionIndex) => {
                  const isCorrect = optionIndex === question.correct;
                  const isChosen = chosen === optionIndex;

                  let optionClass =
                    "border-foreground/15 bg-background text-foreground/80 hover:border-foreground/35 hover:bg-foreground/5";
                  if (answered) {
                    if (isCorrect) {
                      optionClass =
                        "border-emerald-500/50 bg-emerald-500/10 text-emerald-800 dark:text-emerald-200";
                    } else if (isChosen) {
                      optionClass =
                        "border-rose-500/50 bg-rose-500/10 text-rose-700 dark:text-rose-300";
                    } else {
                      optionClass = "border-foreground/10 bg-background text-foreground/40";
                    }
                  }

                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      disabled={answered}
                      onClick={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [index]: optionIndex,
                        }))
                      }
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-sm transition-colors ${optionClass}`}
                    >
                      <span>{option}</span>
                      {answered && isCorrect && <span aria-hidden="true">✓</span>}
                      {answered && isChosen && !isCorrect && <span aria-hidden="true">✕</span>}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p className="mt-2 text-xs leading-relaxed text-foreground/60">
                  {chosenCorrect
                    ? "Верно!"
                    : `Правильный ответ: ${question.options[question.correct]}${
                        /[.!?…)]$/.test(question.options[question.correct]) ? "" : "."
                      }`}
                  {question.explain ? ` ${question.explain}` : ""}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function BlockView({ block }: { block: LessonBlock }) {
  if (block.type === "paragraph") {
    return (
      <p className="whitespace-pre-line text-sm leading-relaxed text-foreground/75 sm:text-[15px]">
        {block.text}
      </p>
    );
  }

  if (block.type === "note") {
    return (
      <div className="rounded-xl border border-sky-500/20 bg-sky-500/[0.06] px-4 py-3 text-sm leading-relaxed text-foreground/75">
        {block.text}
      </div>
    );
  }

  if (block.type === "list") {
    const ListTag = block.ordered ? "ol" : "ul";
    return (
      <ListTag
        className={`flex flex-col gap-1.5 pl-5 text-sm leading-relaxed text-foreground/75 marker:text-foreground/35 sm:text-[15px] ${
          block.ordered ? "list-decimal" : "list-disc"
        }`}
      >
        {block.items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ListTag>
    );
  }

  if (block.type === "quiz") {
    return <LessonQuiz title={block.title} questions={block.questions} />;
  }

  return <LessonTable headers={block.headers} rows={block.rows} />;
}

function TaskCard({
  task,
  done,
  onToggle,
  answerShown,
  onToggleAnswer,
}: {
  task: LessonTask;
  done: boolean;
  onToggle: () => void;
  answerShown: boolean;
  onToggleAnswer: () => void;
}) {
  const meta = TASK_KIND_META[task.kind];

  return (
    <div
      className={`rounded-xl border p-3 transition-colors sm:p-4 ${
        task.kind === "teacher"
          ? "border-rose-500/25 bg-rose-500/[0.03]"
          : "border-foreground/10 bg-background/70"
      } ${done ? "opacity-80" : ""}`}
    >
      <div className="flex items-start gap-2.5">
        <button
          type="button"
          role="checkbox"
          aria-checked={done}
          aria-label={`Задание «${task.title}» выполнено`}
          onClick={onToggle}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
            done
              ? "border-transparent bg-emerald-600 text-white"
              : "border-foreground/25 bg-background hover:border-foreground/50"
          }`}
        >
          {done && (
            <svg
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <path d="M4 10.5l4 4 8-9" />
            </svg>
          )}
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span
              className={`text-sm font-medium ${
                done ? "text-foreground/60 line-through decoration-foreground/25" : ""
              }`}
            >
              {task.title}
            </span>
            <span
              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${meta.className}`}
            >
              {meta.label}
            </span>
            <span className="ml-auto text-[11px] text-foreground/40">{task.duration}</span>
          </div>

          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-foreground/70">
            {task.body}
          </p>

          {task.audio && task.audio.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {task.audio.map((word, index) => (
                <button
                  key={`${word}-${index}`}
                  type="button"
                  onClick={() => speakWord(word)}
                  aria-label={`Произнести: ${word}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
                >
                  <SpeakerIcon />
                  {word}
                </button>
              ))}
            </div>
          )}

          {task.repeat && (
            <p className="mt-2 text-xs font-medium text-foreground/55">↻ {task.repeat}</p>
          )}

          {task.answer && (
            <div className="mt-2.5">
              <button
                type="button"
                onClick={onToggleAnswer}
                className="text-xs font-medium text-sky-700 underline decoration-sky-500/30 underline-offset-2 transition-colors hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
              >
                {answerShown ? "Скрыть ответ" : "Показать ответ"}
              </button>
              {answerShown && (
                <p className="mt-2 whitespace-pre-line rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 font-mono text-[12.5px] leading-relaxed text-foreground/70">
                  {task.answer}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function A0LessonView({ slug }: { slug: string }) {
  const lesson = getA0Lesson(slug);
  const { user } = useAuth();
  const { marks, loaded, setStep } = useLearningProgress();
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  if (!lesson) {
    return null;
  }

  let totalTasks = 0;
  let doneTasks = 0;
  let skippedSections = 0;
  for (const section of lesson.sections) {
    if (marks[progressKey(section.itemId, SKIP_STEP_ID)]) {
      skippedSections += 1;
      continue;
    }
    totalTasks += section.tasks.length;
    for (const task of section.tasks) {
      if (marks[progressKey(section.itemId, task.id)]) {
        doneTasks += 1;
      }
    }
  }
  const percent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-sky-400/20 blur-[130px] dark:bg-sky-500/15"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/a0/${lesson.slug}`}
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> Чек-лист темы
          </Link>
          <Link
            href="/a0"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            Все темы A0
          </Link>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень A0 · Урок · {lesson.sections.length} разделов
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">{lesson.title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-foreground/65 sm:text-base">
            {lesson.subtitle}
          </p>

          <section className="mt-6 rounded-2xl border border-foreground/10 bg-background/80 p-4 backdrop-blur sm:p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h2 className="text-sm font-semibold">
                Пройдено заданий: <span className="tabular-nums">{doneTasks}</span> из {totalTasks}
              </h2>
              <span className="text-xs text-foreground/55">
                {percent}%{skippedSections > 0 ? ` · не изучаю разделов: ${skippedSections}` : ""}
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-foreground/10">
              <div
                className={`h-full rounded-full bg-sky-500 transition-all ${loaded ? "" : "opacity-50"}`}
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-foreground/50">
              Проходи разделы по порядку: сначала читай теорию и слушай примеры, затем выполняй
              практику. Отмечай задание галочкой, только когда действительно его сделал(а). Если
              раздел уже знаком — нажми «Уже знаю — не изучать».
            </p>
          </section>

          <nav aria-label="Разделы урока" className="mt-5 flex flex-wrap gap-2">
            {lesson.sections.map((section, index) => (
              <a
                key={section.itemId}
                href={`#${section.itemId}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-foreground/10 bg-background/70 px-3 py-1.5 text-xs text-foreground/65 transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                <span className="font-semibold tabular-nums text-foreground/45">{index + 1}</span>
                {section.title}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-6 sm:gap-8">
          {lesson.sections.map((section, index) => {
            const skipped = Boolean(marks[progressKey(section.itemId, SKIP_STEP_ID)]);
            const sectionDone = section.tasks.filter((task) =>
              marks[progressKey(section.itemId, task.id)],
            ).length;

            return (
              <section
                key={section.itemId}
                id={section.itemId}
                className="scroll-mt-4 rounded-3xl border border-foreground/10 bg-background/80 p-4 shadow-lg shadow-foreground/[0.03] backdrop-blur sm:scroll-mt-6 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-foreground/45">
                      Раздел {index + 1} из {lesson.sections.length}
                    </span>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight sm:text-2xl">
                      {section.title}
                    </h2>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums ${
                      sectionDone === section.tasks.length
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-foreground/5 text-foreground/55"
                    }`}
                  >
                    Практика: {sectionDone}/{section.tasks.length}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-foreground/60">{section.summary}</p>

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setStep(section.itemId, SKIP_STEP_ID, !skipped)}
                    className="text-xs font-medium text-foreground/45 underline decoration-foreground/25 underline-offset-2 transition-colors hover:text-foreground/75"
                  >
                    {skipped ? "Вернуть раздел в изучение" : "Уже знаю — не изучать"}
                  </button>
                </div>

                {skipped ? (
                  <div className="mt-4 rounded-2xl border border-dashed border-foreground/15 bg-foreground/[0.02] p-4 text-sm text-foreground/55">
                    Раздел помечен как «уже знаю» — материалы и задания скрыты и не учитываются
                    в прогрессе.
                  </div>
                ) : (
                  <>
                    <div className="mt-5 flex flex-col gap-3">
                      {section.blocks.map((block, blockIndex) => (
                        <BlockView key={blockIndex} block={block} />
                      ))}
                    </div>

                    <div className="mt-6">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground/40">
                        Практика
                      </h3>
                      <div className="mt-3 flex flex-col gap-3">
                        {section.tasks.map((task) => {
                          const answerKey = `${section.itemId}::${task.id}`;
                          return (
                            <TaskCard
                              key={task.id}
                              task={task}
                              done={Boolean(marks[progressKey(section.itemId, task.id)])}
                              onToggle={() =>
                                setStep(
                                  section.itemId,
                                  task.id,
                                  !marks[progressKey(section.itemId, task.id)],
                                )
                              }
                              answerShown={Boolean(revealed[answerKey])}
                              onToggleAnswer={() =>
                                setRevealed((prev) => ({
                                  ...prev,
                                  [answerKey]: !prev[answerKey],
                                }))
                              }
                            />
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}
              </section>
            );
          })}
        </div>

        {loaded && !user && (
          <p className="mt-6 rounded-2xl border border-foreground/10 bg-foreground/[0.03] px-4 py-3 text-xs leading-relaxed text-foreground/55">
            Прогресс сохраняется в этом браузере. Чтобы он был доступен на всех устройствах,{" "}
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
            href={`/a0/${lesson.slug}`}
            className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> Вернуться к чек-листу темы
          </Link>
          <Link
            href="/a0"
            className="inline-flex items-center gap-2 text-sm text-foreground/65 transition-colors hover:text-foreground"
          >
            Все темы A0 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
