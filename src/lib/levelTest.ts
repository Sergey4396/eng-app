import {
  LEVEL_TEST_QUESTIONS,
  type LevelTestBand,
  type LevelTestQuestion,
} from "@/content/levelTestQuestions";

export type { LevelTestBand, LevelTestQuestion };

export type LevelBandInfo = {
  id: LevelTestBand;
  code: string;
  title: string;
  description: string;
};

/** Три диапазона, которые показывает тест. */
export const LEVEL_BANDS: LevelBandInfo[] = [
  {
    id: 0,
    code: "A0–A2",
    title: "Начальный уровень",
    description:
      "Вы только начинаете учить английский: понимаете отдельные слова и простые фразы и можете рассказать о себе в нескольких предложениях.",
  },
  {
    id: 1,
    code: "B1–B2",
    title: "Средний уровень",
    description:
      "Вы уверенно общаетесь на знакомые темы, понимаете основную мысль текстов и можете поддержать беседу, хотя сложные темы пока даются с трудом.",
  },
  {
    id: 2,
    code: "C1–C2",
    title: "Продвинутый уровень",
    description:
      "Вы свободно говорите и пишете на английском, понимаете сложные тексты и оттенки смысла и умеете точно выражать свои мысли.",
  },
];

export const TOTAL_QUESTIONS = 20;

/**
 * Адаптивный подбор вопросов.
 *
 * Используем простую модель Раша (по сути Elo для теста): у каждого диапазона
 * своя «сложность» d (-1, 0, +1), а способность пользователя — оценка theta.
 * Вероятность верного ответа на вопрос диапазона b:
 *     P = 1 / (1 + exp(-(theta - d_b)))
 * После каждого ответа theta сдвигается в сторону правильного/неправильного ответа
 * на K * (результат - P), а следующий вопрос берётся из диапазона, ближайшего к theta.
 * Итоговый диапазон определяется по финальному значению theta.
 */
const BAND_DIFFICULTY: Record<LevelTestBand, number> = { 0: -1, 1: 0, 2: 1 };
const START_THETA = 0;
const THETA_STEP = 0.6;
const RESULT_THRESHOLD = 0.5;

function probabilityCorrect(theta: number, band: LevelTestBand): number {
  return 1 / (1 + Math.exp(-(theta - BAND_DIFFICULTY[band])));
}

export function updateTheta(theta: number, band: LevelTestBand, correct: boolean): number {
  return theta + THETA_STEP * ((correct ? 1 : 0) - probabilityCorrect(theta, band));
}

/** Диапазон, из которого стоит задать следующий вопрос: ближайший к текущей оценке theta. */
export function bandForTheta(theta: number): LevelTestBand {
  const raw = Math.round(theta + 1); // центры сложности: -1, 0, +1
  return Math.min(2, Math.max(0, raw)) as LevelTestBand;
}

/** Итоговый диапазон по оценке после всех ответов. */
export function resultBandForTheta(theta: number): LevelTestBand {
  if (theta < -RESULT_THRESHOLD) {
    return 0;
  }
  if (theta >= RESULT_THRESHOLD) {
    return 2;
  }
  return 1;
}

export function getBandInfo(band: LevelTestBand): LevelBandInfo {
  return LEVEL_BANDS[band];
}

export type LevelTestAnswer = {
  question: LevelTestQuestion;
  band: LevelTestBand;
  selectedIndex: number;
  correct: boolean;
};

export type LevelTestSession = {
  theta: number;
  /** Ещё не заданные вопросы каждого диапазона (в случайном порядке). */
  queues: Record<LevelTestBand, LevelTestQuestion[]>;
  current: LevelTestQuestion | null;
  currentBand: LevelTestBand | null;
  answers: LevelTestAnswer[];
};

export type LevelTestSummary = {
  band: LevelTestBand;
  correctCount: number;
  total: number;
  byBand: { band: LevelTestBand; correct: number; total: number }[];
};

const QUESTIONS_BY_BAND: Record<LevelTestBand, LevelTestQuestion[]> = { 0: [], 1: [], 2: [] };
for (const question of LEVEL_TEST_QUESTIONS) {
  QUESTIONS_BY_BAND[question.band].push(question);
}

function shuffle<T>(items: T[], rng: () => number): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function createLevelTestSession(rng: () => number = Math.random): LevelTestSession {
  const queues: Record<LevelTestBand, LevelTestQuestion[]> = {
    0: shuffle(QUESTIONS_BY_BAND[0], rng),
    1: shuffle(QUESTIONS_BY_BAND[1], rng),
    2: shuffle(QUESTIONS_BY_BAND[2], rng),
  };

  const band = bandForTheta(START_THETA);
  const first = queues[band].shift() ?? null;

  return {
    theta: START_THETA,
    queues,
    current: first,
    currentBand: first ? band : null,
    answers: [],
  };
}

export function isSessionFinished(session: LevelTestSession): boolean {
  return session.answers.length >= TOTAL_QUESTIONS || session.current === null;
}

/** Принимает ответ на текущий вопрос и подбирает следующий (или завершает тест). */
export function answerCurrentQuestion(
  session: LevelTestSession,
  selectedIndex: number,
): LevelTestSession {
  const { current, currentBand } = session;
  if (!current || currentBand === null) {
    return session;
  }

  const correct = selectedIndex === current.correctIndex;
  const theta = updateTheta(session.theta, currentBand, correct);
  const answers: LevelTestAnswer[] = [
    ...session.answers,
    { question: current, band: currentBand, selectedIndex, correct },
  ];

  if (answers.length >= TOTAL_QUESTIONS) {
    return { ...session, theta, answers, current: null, currentBand: null };
  }

  const queues: Record<LevelTestBand, LevelTestQuestion[]> = {
    0: [...session.queues[0]],
    1: [...session.queues[1]],
    2: [...session.queues[2]],
  };

  // Основной кандидат — диапазон по текущей оценке; соседние — запасной вариант.
  const preferred = bandForTheta(theta);
  const candidates: LevelTestBand[] =
    preferred === 0 ? [0, 1, 2] : preferred === 1 ? [1, 0, 2] : [2, 1, 0];
  const nextBand = candidates.find((band) => queues[band].length > 0) ?? preferred;
  const nextQuestion = queues[nextBand].shift() ?? null;

  return {
    ...session,
    theta,
    queues,
    current: nextQuestion,
    currentBand: nextQuestion ? nextBand : null,
    answers,
  };
}

export function summarizeSession(session: LevelTestSession): LevelTestSummary {
  const byBand = ([0, 1, 2] as LevelTestBand[]).map((band) => {
    const items = session.answers.filter((answer) => answer.band === band);
    return {
      band,
      correct: items.filter((answer) => answer.correct).length,
      total: items.length,
    };
  });

  return {
    band: resultBandForTheta(session.theta),
    correctCount: session.answers.filter((answer) => answer.correct).length,
    total: session.answers.length,
    byBand,
  };
}
