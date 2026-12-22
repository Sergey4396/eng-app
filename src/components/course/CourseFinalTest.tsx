"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { formatTemplate, type CourseId } from "@/content/courseTypes";
import { getCourse } from "@/lib/courses";
import {
  FINAL_TEST_LENGTH,
  buildFinalTestBank,
  createFinalTest,
  getFinalTestTopics,
  summarizeFinalTest,
  type FinalTestAnswer,
  type FinalTestQuestion,
  type FinalTestSummary,
} from "@/lib/course";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;
// Сколько показываем подсветку правильного/неправильного ответа перед следующим вопросом.
const FEEDBACK_DELAY_MS = 900;


type SavedResult = {
  correctCount: number;
  total: number;
  finishedAt: string;
};

const headerLinkClass =
  "inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground";

const primaryButtonClass =
  "inline-flex items-center justify-center rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85";

const secondaryButtonClass =
  "inline-flex items-center justify-center rounded-full border border-foreground/15 px-6 py-3 text-sm font-medium transition-colors hover:bg-foreground/5";

const cardClass =
  "w-full rounded-3xl border border-foreground/10 bg-background/80 p-6 shadow-xl shadow-foreground/[0.04] backdrop-blur sm:p-10";

function readSavedResult(storageKey: string): SavedResult | null {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }
    const candidate = parsed as Partial<SavedResult>;
    if (
      typeof candidate.correctCount !== "number" ||
      typeof candidate.total !== "number" ||
      typeof candidate.finishedAt !== "string"
    ) {
      return null;
    }
    return candidate as SavedResult;
  } catch {
    return null;
  }
}

function saveResult(storageKey: string, result: SavedResult): void {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(result));
  } catch {
    // localStorage может быть недоступен — результат просто не запомнится.
  }
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return "";
  }
  return date.toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });
}

export default function CourseFinalTest({ courseId }: { courseId: CourseId }) {
  const course = getCourse(courseId);
  const base = `/${course.id}`;
  const storageKey = course.finalTest.storageKey;
  const levels = course.finalTest.levels;
  const [bank] = useState<FinalTestQuestion[]>(() => buildFinalTestBank(course));
  const [topics] = useState(() => getFinalTestTopics(course));
  const [questions, setQuestions] = useState<FinalTestQuestion[] | null>(null);
  const [answers, setAnswers] = useState<FinalTestAnswer[]>([]);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [summary, setSummary] = useState<FinalTestSummary | null>(null);
  const [lastResult, setLastResult] = useState<SavedResult | null>(null);
  const nextTimeoutRef = useRef<number | null>(null);

  // Прошлый результат показываем на стартовом экране (только в этом браузере).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = readSavedResult(storageKey);
      if (saved) {
        setLastResult(saved);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [storageKey]);

  useEffect(() => {
    return () => {
      if (nextTimeoutRef.current !== null) {
        window.clearTimeout(nextTimeoutRef.current);
      }
    };
  }, []);

  function startTest() {
    if (nextTimeoutRef.current !== null) {
      window.clearTimeout(nextTimeoutRef.current);
      nextTimeoutRef.current = null;
    }
    setQuestions(createFinalTest(course, bank));
    setAnswers([]);
    setSelectedIndex(null);
    setSummary(null);
  }

  function handleSelectOption(optionIndex: number) {
    if (!questions || selectedIndex !== null) {
      return;
    }
    const question = questions[answers.length];
    if (!question) {
      return;
    }

    setSelectedIndex(optionIndex);

    nextTimeoutRef.current = window.setTimeout(() => {
      nextTimeoutRef.current = null;

      const answer: FinalTestAnswer = {
        question,
        selectedIndex: optionIndex,
        correct: optionIndex === question.correctIndex,
      };
      const nextAnswers = [...answers, answer];
      setAnswers(nextAnswers);
      setSelectedIndex(null);

      if (nextAnswers.length === questions.length) {
        const result = summarizeFinalTest(course, questions, nextAnswers);
        const saved: SavedResult = {
          correctCount: result.correctCount,
          total: result.total,
          finishedAt: new Date().toISOString(),
        };
        saveResult(storageKey, saved);
        setLastResult(saved);
        setSummary(result);
      }
    }, FEEDBACK_DELAY_MS);
  }

  const finished = Boolean(questions && summary && answers.length === questions.length);
  const currentQuestion = questions && !finished ? questions[answers.length] : undefined;
  const mistakes = answers
    .map((answer, index) => ({ answer, number: index + 1 }))
    .filter(({ answer }) => !answer.correct);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden px-5 py-6 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-[130px] dark:bg-violet-500/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link href={base} className={headerLinkClass}>
            <span aria-hidden="true">←</span> Все темы {course.level}
          </Link>
          <Link
            href="/"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            На главную
          </Link>
        </header>

        <div className="flex flex-1 flex-col justify-center py-8">
          {!questions && (
            // ===================== Стартовый экран =====================
            <div className={cardClass}>
              <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
                Итоговый тест · {FINAL_TEST_LENGTH} вопросов · {topics.length} тем
              </span>

              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                {course.finalTest.title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-foreground/65">
                {formatTemplate(course.finalTest.intro, { length: FINAL_TEST_LENGTH, topics: topics.length })}
              </p>

              <p className="mt-4 text-xs leading-relaxed text-foreground/45">
                Вопросы берутся из мини-тестов всех {topics.length} уроков (всего —{" "}
                {course.finalTestBankSize}): {topics.map((topic) => topic.topicTitle).join(" · ")}.
              </p>

              {lastResult && (
                <p className="mt-5 text-sm text-foreground/55">
                  Прошлый результат:{" "}
                  <span className="font-medium text-foreground">
                    {lastResult.correctCount} из {lastResult.total}
                  </span>{" "}
                  · {formatDate(lastResult.finishedAt)}
                </p>
              )}

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button type="button" onClick={startTest} className={primaryButtonClass}>
                  {lastResult ? "Пройти ещё раз" : "Начать тест"}
                </button>
                <Link href={base} className={secondaryButtonClass}>
                  К темам {course.level}
                </Link>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-foreground/45">
                Отвечай без словаря и подсказок — так результат точнее. Вопросы каждый раз новые,
                поэтому тест можно проходить сколько угодно раз.
              </p>
            </div>
          )}

          {questions && !finished && currentQuestion && (
            // ===================== Экран вопроса =====================
            <div className={cardClass}>
              <div className="flex items-center justify-between text-sm text-foreground/55">
                <span>
                  Вопрос {answers.length + 1} из {questions.length}
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full rounded-full bg-foreground transition-all duration-300"
                  style={{
                    width: `${(answers.length / questions.length) * 100}%`,
                  }}
                />
              </div>

              <h1 className="mt-7 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {currentQuestion.prompt}
              </h1>

              <div className="mt-6 flex flex-col gap-3">
                {currentQuestion.options.map((option, index) => {
                  const answered = selectedIndex !== null;
                  const isSelected = selectedIndex === index;
                  const isCorrectOption = index === currentQuestion.correctIndex;

                  let stateClass =
                    "border-foreground/10 bg-foreground/[0.03] hover:border-foreground/25 hover:bg-foreground/[0.06]";
                  let badgeClass = "border-foreground/15 text-foreground/60";

                  if (answered) {
                    if (isCorrectOption) {
                      stateClass = "border-emerald-500/60 bg-emerald-500/10";
                      badgeClass =
                        "border-emerald-500/60 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
                    } else if (isSelected) {
                      stateClass = "border-red-500/60 bg-red-500/10";
                      badgeClass =
                        "border-red-500/60 bg-red-500/15 text-red-600 dark:text-red-400";
                    } else {
                      stateClass =
                        "border-foreground/10 bg-foreground/[0.02] text-foreground/45";
                    }
                  }

                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(index)}
                      className={`flex w-full items-center gap-4 rounded-2xl border px-4 py-3.5 text-left text-base transition-colors disabled:cursor-default sm:px-5 sm:py-4 sm:text-lg ${stateClass}`}
                    >
                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium ${badgeClass}`}
                      >
                        {OPTION_LETTERS[index]}
                      </span>
                      <span className="min-w-0 break-words">{option}</span>
                      {answered && isCorrectOption && (
                        <span className="ml-auto text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                          ✓
                        </span>
                      )}
                      {answered && isSelected && !isCorrectOption && (
                        <span className="ml-auto text-sm font-semibold text-red-500">✕</span>
                      )}
                    </button>
                  );
                })}
              </div>

              <p aria-live="polite" className="mt-5 min-h-5 text-sm text-foreground/55">
                {selectedIndex !== null
                  ? selectedIndex === currentQuestion.correctIndex
                    ? "Верно!"
                    : "Не совсем — правильный ответ отмечен зелёным."
                  : ""}
              </p>
            </div>
          )}

          {questions && finished && summary && (
            // ===================== Экран результата =====================
            <div className={cardClass}>
              <div className="text-center">
                <p className="text-xs font-medium uppercase tracking-wider text-foreground/45">
                  Результат теста
                </p>
                <div className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
                  {summary.correctCount} из {summary.total}
                </div>
                <p className="mt-1.5 text-sm text-foreground/55">
                  {summary.percent}% правильных ответов
                </p>
                <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {levels[summary.level].title}
                </h1>
                <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-foreground/65 sm:text-base">
                  {levels[summary.level].description}
                </p>
              </div>

              <div className="mt-7 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-4 text-left sm:p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-sm font-semibold">Результат по темам</h2>
                  <span className="text-xs text-foreground/50">правильных ответов</span>
                </div>

                <ul className="mt-4 flex flex-col gap-3.5">
                  {summary.byTopic.map((row) => {
                    const full = row.correct === row.total;
                    const zero = row.correct === 0;
                    const percent = row.total > 0 ? (row.correct / row.total) * 100 : 0;
                    const barTone = full ? "bg-emerald-500" : zero ? "bg-rose-400" : "bg-amber-400";
                    return (
                      <li key={row.lessonSlug} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="min-w-0 flex-1 basis-40 text-sm font-medium">
                          {row.topicTitle}
                        </span>
                        <span className="shrink-0 text-xs tabular-nums text-foreground/55">
                          {row.correct} из {row.total}
                        </span>
                        {full ? (
                          <span className="shrink-0 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            ✓ без ошибок
                          </span>
                        ) : (
                          <Link
                            href={`${base}/${row.lessonSlug}/lesson/`}
                            className="shrink-0 text-xs font-medium text-sky-700 underline decoration-sky-500/30 underline-offset-2 transition-colors hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
                          >
                            Повторить
                          </Link>
                        )}
                        <span className="relative order-last h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                          <span
                            className={`absolute inset-y-0 left-0 rounded-full transition-all ${barTone}`}
                            style={{ width: `${percent}%` }}
                          />
                        </span>
                      </li>
                    );
                  })}
                </ul>

                {summary.weakTopics.length > 0 && (
                  <p className="mt-4 text-xs leading-relaxed text-foreground/45">
                    Темы с ошибками отмечены ссылкой «Повторить»: открой урок и загляни в нужные
                    разделы, а потом попробуй тест ещё раз.
                  </p>
                )}
              </div>

              {mistakes.length > 0 && (
                <details className="mt-5 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-4 text-left sm:p-5">
                  <summary className="cursor-pointer text-sm font-semibold marker:text-foreground/40">
                    Разобрать ошибки ({mistakes.length})
                  </summary>
                  <div className="mt-4 flex flex-col gap-4">
                    {mistakes.map(({ answer, number }) => (
                      <div
                        key={answer.question.id}
                        className="border-t border-foreground/10 pt-4 first:border-t-0 first:pt-0"
                      >
                        <p className="text-sm font-medium leading-relaxed">
                          <span className="mr-1.5 text-foreground/40">{number}.</span>
                          {answer.question.prompt}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-rose-600 dark:text-rose-300">
                          Ваш ответ: {answer.question.options[answer.selectedIndex]}
                        </p>
                        <p className="mt-0.5 text-xs leading-relaxed text-emerald-700 dark:text-emerald-300">
                          Правильный ответ:{" "}
                          {answer.question.options[answer.question.correctIndex]}
                        </p>
                        {answer.question.explain && (
                          <p className="mt-1 text-xs leading-relaxed text-foreground/55">
                            {answer.question.explain}
                          </p>
                        )}
                        <p className="mt-1 text-[11px] text-foreground/40">
                          {answer.question.topicTitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button type="button" onClick={startTest} className={primaryButtonClass}>
                  Пройти ещё раз
                </button>
                <Link href={base} className={secondaryButtonClass}>
                  К темам {course.level}
                </Link>
              </div>

              <p className="mt-4 text-center text-xs leading-relaxed text-foreground/45">
                Вопросы выбираются случайно из банка мини-тестов курса. Результат сохраняется
                только в этом браузере.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
