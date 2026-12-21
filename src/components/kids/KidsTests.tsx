"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";
import { kidsPupilLevel, type KidsWord } from "@/lib/kidsData";
import {
  KIDS_TEST_CARROT_PER_ANSWER,
  KIDS_TEST_FINISH_BONUS,
  KIDS_TEST_QUESTIONS,
  kidsTestsForPupil,
  makeKidsBonusTest,
  type KidsTestDef,
} from "@/lib/kidsTests";
import { kidsAddCarrots, useKidsStore } from "@/lib/kidsStore";
import { useKidsAudio, type KidsAudioApi } from "@/hooks/useKidsAudio";
import { KidsLevelPicker, KidsShell } from "@/components/kids/KidsShell";

const RED_COUNTER = KIDS_IMAGE_MAP["Счетчик красный"];
const GREEN_COUNTER = KIDS_IMAGE_MAP["Счетчик зеленый"];
const FINISHED_IMAGE = KIDS_IMAGE_MAP["Тест закончен"];
const FINISHED_IMAGE_2 = KIDS_IMAGE_MAP["Тест закончен2"];

type Option = { word: KidsWord; image: string };

function pickOptions(pool: KidsWord[], lastWord: string): { options: Option[]; correct: number } {
  const indexes: number[] = [];
  const copy = pool.map((_, i) => i);
  while (copy.length > 0 && indexes.length < 4) {
    const r = Math.floor(Math.random() * copy.length);
    indexes.push(copy.splice(r, 1)[0]);
  }
  // На всякий случай (в группах всегда >= 9 слов, но пул может быть маленьким).
  while (indexes.length < 4) {
    indexes.push(Math.floor(Math.random() * pool.length));
  }
  const options: Option[] = indexes.map((idx) => {
    const word = pool[idx];
    const image = word.img[Math.floor(Math.random() * word.img.length)] ?? "";
    return { word, image };
  });
  let correct = Math.floor(Math.random() * 4);
  if (options[correct].word.en === lastWord) {
    correct = (correct + 1) % 4;
  }
  return { options, correct };
}

function Counter({ image, value, color, testId }: { image: string; value: number; color: string; testId: string }) {
  return (
    <div className="relative flex h-12 w-20 items-center justify-center sm:h-14 sm:w-24" title={testId}>
      <img src={image} alt="" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
      <span className={`relative text-xl font-extrabold sm:text-2xl ${color}`} data-testid={testId}>
        {value}
      </span>
    </div>
  );
}

function TestPlayer({
  test,
  audio,
  onExit,
  onRestart,
}: {
  test: KidsTestDef;
  audio: KidsAudioApi;
  onExit: () => void;
  onRestart: () => void;
}) {
  const [questionNo, setQuestionNo] = useState(1);
  const [right, setRight] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [options, setOptions] = useState<Option[]>([]);
  const [correct, setCorrect] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [phase, setPhase] = useState<"answering" | "revealing" | "finished">("answering");
  const [showCorrectBig, setShowCorrectBig] = useState(false);
  const [justEarned, setJustEarned] = useState(0);

  const rightRef = useRef(0);
  const lastWordRef = useRef("");
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);
  const later = useCallback((ms: number, fn: () => void) => {
    const id = window.setTimeout(() => {
      timersRef.current = timersRef.current.filter((t) => t !== id);
      fn();
    }, ms);
    timersRef.current.push(id);
  }, []);

  const newQuestion = useCallback(() => {
    const { options: opts, correct: correctIdx } = pickOptions(test.words, lastWordRef.current);
    lastWordRef.current = opts[correctIdx].word.en;
    setOptions(opts);
    setCorrect(correctIdx);
    setPicked(null);
    setShowCorrectBig(false);
    setJustEarned(0);
    setPhase("answering");
    const wordAudio = opts[correctIdx].word.audio;
    later(700, () => {
      audio.playWord(wordAudio);
    });
  }, [audio, later, test.words]);

  // Первый вопрос.
  useEffect(() => {
    newQuestion();
    return () => {
      clearTimers();
      audio.stopAll();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const answer = (idx: number) => {
    if (phase !== "answering" || options.length === 0) return;
    setPicked(idx);
    setPhase("revealing");
    if (idx === correct) {
      audio.playSfx("yes");
      audio.playSfx("ding", 0.9);
      const reward = test.bonus ? KIDS_TEST_CARROT_PER_ANSWER * 2 : KIDS_TEST_CARROT_PER_ANSWER;
      kidsAddCarrots(reward);
      setJustEarned(reward);
      const nextRight = rightRef.current + 1;
      rightRef.current = nextRight;
      setRight(nextRight);
      later(1250, () => {
        if (nextRight >= KIDS_TEST_QUESTIONS) {
          kidsAddCarrots(KIDS_TEST_FINISH_BONUS);
          audio.playSfx("ding");
          setPhase("finished");
        } else {
          setQuestionNo((n) => n + 1);
          newQuestion();
        }
      });
    } else {
      audio.playSfx("no");
      audio.playSfx("wrong", 0.8);
      setWrong((w) => w + 1);
      setShowCorrectBig(true);
      later(2500, () => {
        setQuestionNo((n) => n + 1);
        newQuestion();
      });
    }
  };

  const currentWord = options[correct]?.word;

  return (
    <KidsShell
      active="tests"
      backLabel="К тестам"
      onBack={onExit}
      right={
        <span className="hidden items-center gap-2 text-sm font-semibold text-foreground/60 sm:inline-flex" data-testid="test-progress">
          {test.bonus ? "Бонусный тест ×2" : test.titleRu} · правильно {right} из {KIDS_TEST_QUESTIONS}
        </span>
      }
    >
      <div className="relative mt-4 flex flex-1 flex-col items-center pb-4" data-testid="test-player">
        <div className="flex w-full max-w-md items-center justify-center gap-2 text-center">
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl" data-testid="test-question-title">
            Вопрос №{questionNo}
          </h1>
          {test.bonus && (
            <span className="rounded-full bg-fuchsia-100 px-2.5 py-1 text-xs font-bold text-fuchsia-700">×2</span>
          )}
        </div>
        <p className="mt-1 text-center text-sm text-foreground/55">
          {test.bonus ? `${test.titleRu}: за правильный ответ — 2 морковки` : "Выберите картинку, которая подходит к слову внизу"}
        </p>

        <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-3 sm:gap-4" data-testid="test-options">
          {options.map((opt, i) => {
            const isPicked = picked === i;
            const isCorrect = i === correct;
            const revealing = phase !== "answering";
            let ring = "border-black/5 hover:-translate-y-0.5 hover:shadow-lg";
            if (revealing && isCorrect) ring = "border-emerald-500 ring-4 ring-emerald-200";
            else if (revealing && isPicked) ring = "border-red-400 ring-4 ring-red-100 opacity-80";
            else if (revealing) ring = "border-black/5 opacity-45 grayscale";
            return (
              <button
                key={`${questionNo}-${i}`}
                type="button"
                data-testid={`test-option-${i}`}
                data-word={opt.word.en}
                disabled={revealing}
                onClick={() => answer(i)}
                className={`relative aspect-square overflow-hidden rounded-[26px] border-2 bg-white p-2 shadow-md transition-all active:scale-[0.97] ${ring}`}
              >
                <img src={opt.image} alt="" draggable={false} className="pointer-events-none h-full w-full object-contain" />
                {revealing && isPicked && !isCorrect && (
                  <span aria-hidden="true" className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-500 text-sm font-bold text-white shadow">✕</span>
                )}
                {revealing && isCorrect && (
                  <span aria-hidden="true" className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white shadow">✓</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex w-full max-w-md items-center justify-between gap-2">
          <Counter image={RED_COUNTER} value={wrong} color="text-white" testId="test-wrong" />
          <button
            type="button"
            data-testid="test-word"
            onClick={() => currentWord && audio.playWord(currentWord.audio)}
            className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-2xl px-2 py-1 text-center transition-colors hover:bg-black/5"
            title="Нажмите, чтобы услышать слово ещё раз"
          >
            <span className="min-w-0 break-words text-2xl font-extrabold leading-tight text-neutral-900 sm:text-3xl" data-testid="test-word-text">
              {currentWord?.en ?? ""}
            </span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true">
              <path d="M11 5 6 9H2v6h4l5 4V5Z" />
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </svg>
          </button>
          <Counter image={GREEN_COUNTER} value={right} color="text-black" testId="test-right" />
        </div>

        <p className="mt-1 h-5 text-sm font-semibold text-amber-600" data-testid="test-earned" aria-live="polite">
          {justEarned > 0 && phase === "revealing" ? `+${justEarned} ${test.bonus ? "морковки (бонус ×2)" : "морковка"}!` : ""}
        </p>

        {showCorrectBig && currentWord && (
          <div className="pointer-events-none fixed inset-0 z-40 flex items-center justify-center bg-black/20 p-6 backdrop-blur-[2px]">
            <div className="flex aspect-square w-[min(74vw,360px)] animate-[kids-pop_0.35s_ease-out] items-center justify-center rounded-[32px] border-4 border-emerald-400 bg-white p-2 shadow-2xl">
              <img src={options[correct].image} alt={currentWord.en} className="h-full w-full object-contain" />
            </div>
          </div>
        )}

        {phase === "finished" && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" data-testid="test-finished">
            <div className="w-full max-w-sm overflow-hidden rounded-[30px] bg-white text-center text-neutral-900 shadow-2xl">
              <div className="relative bg-gradient-to-b from-amber-100 to-white px-5 pb-4 pt-5">
                {(FINISHED_IMAGE || FINISHED_IMAGE_2) && (
                  <img src={FINISHED_IMAGE || FINISHED_IMAGE_2} alt="" draggable={false} className="mx-auto h-28 w-28 object-contain" />
                )}
                <h2 className="mt-1 text-2xl font-extrabold">Тест пройден!</h2>
                <p className="mt-1 text-sm text-neutral-500">
                  Правильных ответов: {right} · ошибок: {wrong}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-amber-400 px-5 py-2 text-xl font-extrabold text-amber-950 shadow">
                  + {KIDS_TEST_FINISH_BONUS} морковок
                </div>
                {test.bonus && <p className="mt-2 text-xs font-semibold text-fuchsia-600">Бонусный тест: за ответы начислялось ×2</p>}
              </div>
              <div className="grid grid-cols-2 gap-2 border-t border-neutral-100 p-4">
                <button
                  type="button"
                  onClick={onRestart}
                  data-testid="test-again"
                  className="rounded-full bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                >
                  Ещё раз
                </button>
                <button
                  type="button"
                  onClick={onExit}
                  data-testid="test-finish-exit"
                  className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
                >
                  К тестам
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </KidsShell>
  );
}

export default function KidsTests() {
  const { level } = useKidsStore();
  const pupil = kidsPupilLevel(level);
  const audio = useKidsAudio();
  const tests = useMemo(() => kidsTestsForPupil(pupil), [pupil]);
  const [active, setActive] = useState<KidsTestDef | null>(null);
  const [session, setSession] = useState(0);

  const startTest = useCallback((test: KidsTestDef) => {
    audio.stopAll();
    setActive(test);
    setSession((s) => s + 1);
  }, [audio]);

  const startBonus = useCallback(() => {
    startTest(makeKidsBonusTest(pupil.testLevel));
  }, [pupil.testLevel, startTest]);

  // Переход из модалки «не хватает морковок»: /kids/tests/#bonus сразу запускает бонусный тест.
  useEffect(() => {
    const check = () => {
      if (window.location.hash === "#bonus") {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        startBonus();
      }
    };
    check();
    window.addEventListener("hashchange", check);
    window.addEventListener("popstate", check);
    return () => {
      window.removeEventListener("hashchange", check);
      window.removeEventListener("popstate", check);
    };
  }, [startBonus]);

  if (active) {
    return (
      <TestPlayer
        key={`${active.id}-${session}`}
        test={active}
        audio={audio}
        onExit={() => {
          audio.stopAll();
          setActive(null);
        }}
        onRestart={() => {
          audio.stopAll();
          setSession((s) => s + 1);
        }}
      />
    );
  }

  const bonus = makeKidsBonusTest(pupil.testLevel);
  const perAnswer = KIDS_TEST_CARROT_PER_ANSWER;

  return (
    <KidsShell
      active="tests"
      title="Тесты"
      subtitle="Показываем английское слово — нужно выбрать подходящую картинку из четырёх. За правильный ответ — морковка, за весь тест из 20 правильных ответов — ещё 20 морковок."
    >
      <div className="mt-6 rounded-[24px] border border-black/5 bg-white/70 p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-white/5">
        <KidsLevelPicker />
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-foreground/60">
          <span>
            <b className="text-foreground">+{perAnswer}</b> морковка за правильный ответ
          </span>
          <span>
            <b className="text-foreground">+{KIDS_TEST_FINISH_BONUS}</b> морковок за 20 правильных ответов
          </span>
          <span>
            <b className="text-fuchsia-600">×2</b> в бонусном тесте
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="test-list">
        {tests.map((test) => (
          <button
            key={test.id}
            type="button"
            data-testid={`test-card-${test.id}`}
            onClick={() => startTest(test)}
            className="group flex items-center gap-4 rounded-[26px] border border-black/5 bg-white p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98]"
          >
            <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white">
              <img src={test.icon} alt="" draggable={false} loading="lazy" className="h-full w-full object-contain transition-transform group-hover:scale-105" />
            </div>
            <div className="min-w-0">
              <p className="text-lg font-bold leading-tight">{test.titleRu}</p>
              <p className="mt-0.5 text-sm text-foreground/55">{test.subtitleRu}</p>
              <p className="mt-1.5 text-xs font-semibold text-emerald-700">20 вопросов · +{KIDS_TEST_FINISH_BONUS} морковок</p>
            </div>
          </button>
        ))}
        <button
          type="button"
          data-testid="test-card-bonus"
          onClick={startBonus}
          className="group flex items-center gap-4 rounded-[26px] border-2 border-fuchsia-300 bg-gradient-to-br from-fuchsia-50 to-amber-50 p-3.5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] dark:from-fuchsia-500/10 dark:to-amber-500/10"
        >
          <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white">
            <img src={bonus.icon} alt="" draggable={false} loading="lazy" className="h-full w-full object-contain transition-transform group-hover:scale-105" />
          </div>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight text-fuchsia-700">Бонусный тест ×2</p>
            <p className="mt-0.5 text-sm text-foreground/60">{bonus.subtitleRu}</p>
            <p className="mt-1.5 text-xs font-semibold text-fuchsia-700">+2 морковки за ответ · +20 в конце</p>
          </div>
        </button>
      </div>
    </KidsShell>
  );
}
