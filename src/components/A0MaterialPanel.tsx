"use client";

import { useState } from "react";
import {
  SKIP_STEP_ID,
  progressKey,
  type LearningMarks,
} from "@/hooks/useLearningProgress";
import type { A0MaterialStep, A0StepKind } from "@/content/a0Materials";

const STEP_KIND_META: Record<A0StepKind, { label: string; className: string }> = {
  read: {
    label: "Теория",
    className: "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300",
  },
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
    const utterance = new SpeechSynthesisUtterance(text);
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

type A0MaterialPanelProps = {
  itemId: string;
  steps: A0MaterialStep[];
  marks: LearningMarks;
  setStep: (itemId: string, stepId: string, done: boolean) => void;
};

export default function A0MaterialPanel({
  itemId,
  steps,
  marks,
  setStep,
}: A0MaterialPanelProps) {
  const [open, setOpen] = useState(false);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const skipped = Boolean(marks[progressKey(itemId, SKIP_STEP_ID)]);
  const doneCount = steps.reduce(
    (sum, step) => sum + (marks[progressKey(itemId, step.id)] ? 1 : 0),
    0,
  );
  const allDone = doneCount === steps.length;

  return (
    <div className="mt-3 border-t border-foreground/10 pt-3">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/[0.03] px-3 py-1.5 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/30 hover:bg-foreground/[0.06]"
        >
          {open ? "Скрыть материалы" : "Как выучить"}
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] tabular-nums ${
              allDone
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                : "bg-foreground/10 text-foreground/60"
            }`}
          >
            {doneCount}/{steps.length}
          </span>
          <span
            aria-hidden="true"
            className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>

        {skipped && (
          <span className="inline-flex items-center rounded-full border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] font-medium text-foreground/60">
            Не изучаю — уже знаю
          </span>
        )}
      </div>

      {open && (
        <div className="mt-3 rounded-2xl border border-foreground/10 bg-foreground/[0.02] p-3 sm:p-4">
          {skipped ? (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-foreground/65">
                Пункт отмечен как «уже знаю» — материалы скрыты.
              </p>
              <button
                type="button"
                onClick={() => setStep(itemId, SKIP_STEP_ID, false)}
                className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground/75 transition-colors hover:border-foreground/30 hover:bg-foreground/5"
              >
                Вернуть в изучение
              </button>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-2">
                {steps.map((step) => {
                  const done = Boolean(marks[progressKey(itemId, step.id)]);
                  const meta = STEP_KIND_META[step.kind];
                  const answerShown = Boolean(revealed[step.id]);

                  return (
                    <div
                      key={step.id}
                      className={`rounded-xl border p-3 transition-colors sm:p-3.5 ${
                        step.kind === "teacher"
                          ? "border-rose-500/25 bg-rose-500/[0.03]"
                          : "border-foreground/10 bg-background/70"
                      } ${done ? "opacity-80" : ""}`}
                    >
                      <div className="flex items-start gap-2.5">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={done}
                          aria-label={`Шаг «${step.title}» выполнен`}
                          onClick={() => setStep(itemId, step.id, !done)}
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
                                done
                                  ? "text-foreground/60 line-through decoration-foreground/25"
                                  : ""
                              }`}
                            >
                              {step.title}
                            </span>
                            <span
                              className={`rounded-full border px-2 py-0.5 text-[10px] font-medium ${meta.className}`}
                            >
                              {meta.label}
                            </span>
                            <span className="ml-auto text-[11px] text-foreground/40">
                              {step.duration}
                            </span>
                          </div>

                          <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-foreground/70">
                            {step.body}
                          </p>

                          {step.audio && step.audio.length > 0 && (
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {step.audio.map((word, index) => (
                                <button
                                  key={`${word}-${index}`}
                                  type="button"
                                  onClick={() => speakWord(word)}
                                  aria-label={`Произнести: ${word}`}
                                  className="inline-flex items-center gap-1.5 rounded-full border border-foreground/15 bg-background px-2.5 py-1 text-xs font-medium text-foreground/80 transition-colors hover:border-foreground/35 hover:bg-foreground/5"
                                >
                                  <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  >
                                    <path d="M11 5 6 9H2v6h4l5 4V5z" />
                                    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                                  </svg>
                                  {word}
                                </button>
                              ))}
                            </div>
                          )}

                          {step.repeat && (
                            <p className="mt-2 text-xs font-medium text-foreground/55">
                              ↻ {step.repeat}
                            </p>
                          )}

                          {step.answer && (
                            <div className="mt-2.5">
                              <button
                                type="button"
                                onClick={() =>
                                  setRevealed((prev) => ({
                                    ...prev,
                                    [step.id]: !prev[step.id],
                                  }))
                                }
                                className="text-xs font-medium text-sky-700 underline decoration-sky-500/30 underline-offset-2 transition-colors hover:text-sky-800 dark:text-sky-300 dark:hover:text-sky-200"
                              >
                                {answerShown ? "Скрыть ответ" : "Показать ответ"}
                              </button>
                              {answerShown && (
                                <p className="mt-2 whitespace-pre-line rounded-lg border border-foreground/10 bg-foreground/[0.03] px-3 py-2 font-mono text-[12.5px] leading-relaxed text-foreground/70">
                                  {step.answer}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-foreground/10 pt-3">
                <p className="text-xs text-foreground/45">
                  Уже знаете это твёрдо? Пропустите пункт — шаги не нужно будет делать.
                </p>
                <button
                  type="button"
                  onClick={() => setStep(itemId, SKIP_STEP_ID, true)}
                  className="rounded-full border border-foreground/15 px-3 py-1.5 text-xs font-medium text-foreground/65 transition-colors hover:border-foreground/30 hover:bg-foreground/5"
                >
                  Не изучаю — уже знаю
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
