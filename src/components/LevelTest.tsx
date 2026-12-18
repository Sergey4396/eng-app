"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  LEVEL_BANDS,
  TOTAL_QUESTIONS,
  answerCurrentQuestion,
  createLevelTestSession,
  getBandInfo,
  isSessionFinished,
  summarizeSession,
  type LevelTestSession,
  type LevelTestSummary,
} from "@/lib/levelTest";

const OPTION_LETTERS = ["A", "B", "C", "D"] as const;
// Сколько показываем подсветку правильного/неправильного ответа перед следующим вопросом.
const FEEDBACK_DELAY_MS = 900;
const RESULT_STORAGE_KEY = "eng-app:level-test-result";

type SavedResult = {
  band: 0 | 1 | 2;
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

function readSavedResult(): SavedResult | null {
  try {
    const raw = window.localStorage.getItem(RESULT_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) {
      return null;
    }
    const candidate = parsed as Partial<SavedResult>;
    if (candidate.band !== 0 && candidate.band !== 1 && candidate.band !== 2) {
      return null;
    }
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

function saveResult(result: SavedResult): void {
  try {
    window.localStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(result));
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

export default function LevelTest() {
  const [session, setSession] = useState<LevelTestSession | null>(null);
  const [summary, setSummary] = useState<LevelTestSummary | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [lastResult, setLastResult] = useState<SavedResult | null>(null);
  const nextTimeoutRef = useRef<number | null>(null);

  // Прошлый результат показываем на стартовом экране (только в этом браузере).
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = readSavedResult();
      if (saved) {
        setLastResult(saved);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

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
    setSession(createLevelTestSession());
    setSummary(null);
    setSelectedIndex(null);
  }

  function handleSelectOption(optionIndex: number) {
    if (!session || !session.current || selectedIndex !== null) {
      return;
    }

    setSelectedIndex(optionIndex);

    nextTimeoutRef.current = window.setTimeout(() => {
      nextTimeoutRef.current = null;

      const next = answerCurrentQuestion(session, optionIndex);
      if (isSessionFinished(next)) {
        const result = summarizeSession(next);
        const saved: SavedResult = {
          band: result.band,
          correctCount: result.correctCount,
          total: result.total,
          finishedAt: new Date().toISOString(),
        };
        saveResult(saved);
        setLastResult(saved);
        setSummary(result);
      }

      setSession(next);
      setSelectedIndex(null);
    }, FEEDBACK_DELAY_MS);
  }

  const finished = Boolean(session && summary && isSessionFinished(session));

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden px-5 py-6 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[130px] dark:bg-indigo-500/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col">
        <header>
          <Link href="/" className={headerLinkClass}>
            <span aria-hidden="true">←</span> На главную
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-8">
          {!session && (
            // ===================== Стартовый экран =====================
            <div className={cardClass}>
              <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
                Адаптивный тест · {TOTAL_QUESTIONS} вопросов
              </span>

              <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Какой у вас уровень английского?
              </h1>
              <p className="mt-3 text-base leading-relaxed text-foreground/65">
                Ответьте на {TOTAL_QUESTIONS} вопросов с вариантами ответа. Тест адаптивный:
                сложность следующего вопроса зависит от ваших предыдущих ответов, поэтому
                он точнее определяет уровень, чем обычный тест.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {LEVEL_BANDS.map((band) => (
                  <div
                    key={band.id}
                    className="rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-4"
                  >
                    <div className="text-lg font-semibold tracking-tight">{band.code}</div>
                    <div className="mt-0.5 text-sm text-foreground/60">{band.title}</div>
                  </div>
                ))}
              </div>

              {lastResult && (
                <p className="mt-5 text-sm text-foreground/55">
                  Прошлый результат:{" "}
                  <span className="font-medium text-foreground">
                    {LEVEL_BANDS[lastResult.band].code}
                  </span>{" "}
                  · {lastResult.correctCount} из {lastResult.total} правильных ·{" "}
                  {formatDate(lastResult.finishedAt)}
                </p>
              )}

              <button type="button" onClick={startTest} className={`mt-7 w-full sm:w-auto ${primaryButtonClass}`}>
                Начать тест
              </button>
            </div>
          )}

          {session && !finished && session.current && (
            // ===================== Экран вопроса =====================
            <div className={cardClass}>
              <div className="flex items-center justify-between text-sm text-foreground/55">
                <span>
                  Вопрос {session.answers.length + 1} из {TOTAL_QUESTIONS}
                </span>
              </div>

              <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full rounded-full bg-foreground transition-all duration-300"
                  style={{
                    width: `${(session.answers.length / TOTAL_QUESTIONS) * 100}%`,
                  }}
                />
              </div>

              <h2 className="mt-7 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
                {session.current.prompt}
              </h2>

              <div className="mt-6 flex flex-col gap-3">
                {session.current.options.map((option, index) => {
                  const answered = selectedIndex !== null;
                  const isSelected = selectedIndex === index;
                  const isCorrectOption = index === session.current!.correctIndex;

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
                      stateClass = "border-foreground/10 bg-foreground/[0.02] text-foreground/45";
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
                      <span>{option}</span>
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

              <p
                aria-live="polite"
                className="mt-5 h-5 text-sm text-foreground/55"
              >
                {selectedIndex !== null
                  ? selectedIndex === session.current.correctIndex
                    ? "Верно!"
                    : "Не совсем — правильный ответ отмечен зелёным."
                  : ""}
              </p>
            </div>
          )}

          {session && finished && summary && (
            // ===================== Экран результата =====================
            <div className={`${cardClass} text-center`}>
              <p className="text-xs font-medium uppercase tracking-wider text-foreground/45">
                Ваш результат
              </p>
              <div className="mt-2 text-5xl font-bold tracking-tight sm:text-6xl">
                {getBandInfo(summary.band).code}
              </div>
              <h1 className="mt-2 text-xl font-semibold sm:text-2xl">
                {getBandInfo(summary.band).title}
              </h1>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-foreground/65 sm:text-base">
                {getBandInfo(summary.band).description}
              </p>

              <div className="mt-7 rounded-2xl border border-foreground/10 bg-foreground/[0.03] p-4 text-left sm:p-5">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-foreground/60">Правильных ответов</span>
                  <span className="text-lg font-semibold">
                    {summary.correctCount} из {summary.total}
                  </span>
                </div>

                <div className="mt-4 flex flex-col gap-2.5">
                  {summary.byBand.map((row) => (
                    <div key={row.band} className="flex items-center gap-3 text-sm">
                      <span className="w-16 shrink-0 font-medium">
                        {LEVEL_BANDS[row.band].code}
                      </span>
                      <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-foreground/10">
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-foreground/70"
                          style={{
                            width: `${row.total > 0 ? (row.correct / row.total) * 100 : 0}%`,
                          }}
                        />
                      </span>
                      <span className="w-16 shrink-0 text-right tabular-nums text-foreground/60">
                        {row.total > 0 ? `${row.correct} из ${row.total}` : "—"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-foreground/45">
                Это ориентировочная оценка: тест адаптивный и не заменяет официальный экзамен.
                Отвечайте, не пользуясь словарём и переводчиком, — так результат будет точнее.
              </p>

              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button type="button" onClick={startTest} className={primaryButtonClass}>
                  Пройти ещё раз
                </button>
                <Link href="/" className={secondaryButtonClass}>
                  На главную
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
