// Итоговый тест A0: банк вопросов собирается из мини-тестов всех 12 уроков.
// За одно прохождение — 25 случайных вопросов: по 2 из каждой темы и ещё 1 из случайной темы.
// Варианты ответа в каждом вопросе перемешиваются, поэтому выучить «ответ под буквой B» нельзя.

import { A0_GROUPS } from "@/content/a0";
import { getA0Lesson } from "@/content/a0Lessons";

export type A0FinalTestQuestion = {
  /** Уникальный id вопроса в банке: урок:раздел:тест:номер. */
  id: string;
  lessonSlug: string;
  topicTitle: string;
  prompt: string;
  options: string[];
  /** Индекс правильного варианта уже в перемешанных options. */
  correctIndex: number;
  explain?: string;
};

export type A0FinalTestAnswer = {
  question: A0FinalTestQuestion;
  selectedIndex: number;
  correct: boolean;
};

export type A0FinalTestTopicResult = {
  lessonSlug: string;
  topicTitle: string;
  correct: number;
  total: number;
};

export type A0FinalTestLevel = "excellent" | "good" | "keep-going";

export type A0FinalTestSummary = {
  correctCount: number;
  total: number;
  percent: number;
  level: A0FinalTestLevel;
  byTopic: A0FinalTestTopicResult[];
  weakTopics: A0FinalTestTopicResult[];
};

export const A0_FINAL_TEST_LENGTH = 25;

type Rng = () => number;

function shuffle<T>(items: T[], rng: Rng): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function normalizePrompt(prompt: string): string {
  return prompt.toLowerCase().replace(/ё/g, "е").replace(/\s+/g, " ").trim();
}

function buildBank(): A0FinalTestQuestion[] {
  const bank: A0FinalTestQuestion[] = [];
  for (const group of A0_GROUPS) {
    const lesson = getA0Lesson(group.slug);
    if (!lesson) {
      continue;
    }
    for (const section of lesson.sections) {
      let quizNumber = 0;
      for (const block of section.blocks) {
        if (block.type !== "quiz") {
          continue;
        }
        quizNumber += 1;
        block.questions.forEach((question, questionIndex) => {
          bank.push({
            id: `${lesson.slug}:${section.itemId}:${quizNumber}:${questionIndex + 1}`,
            lessonSlug: lesson.slug,
            topicTitle: group.title,
            prompt: question.prompt,
            options: question.options,
            correctIndex: question.correct,
            ...(question.explain ? { explain: question.explain } : {}),
          });
        });
      }
    }
  }
  return bank;
}

/** Все вопросы мини-тестов курса (491 вопрос из 12 уроков). */
export const A0_FINAL_TEST_BANK: A0FinalTestQuestion[] = buildBank();
export const A0_FINAL_TEST_BANK_SIZE = A0_FINAL_TEST_BANK.length;

/** Темы курса, из которых собирается тест (в порядке чек-листа). */
export const A0_FINAL_TEST_TOPICS: { lessonSlug: string; topicTitle: string }[] = A0_GROUPS.filter(
  (group) => Boolean(getA0Lesson(group.slug)),
).map((group) => ({ lessonSlug: group.slug, topicTitle: group.title }));

/**
 * Собирает новый вариант итогового теста: 25 вопросов, в каждой теме минимум 2 вопроса,
 * одинаковые формулировки вопросов в один тест не попадают, варианты ответа перемешаны.
 * rng можно подменить в тестах; по умолчанию — Math.random().
 */
export function createA0FinalTest(rng: Rng = Math.random): A0FinalTestQuestion[] {
  const topics = A0_FINAL_TEST_TOPICS;
  const baseQuota = Math.floor(A0_FINAL_TEST_LENGTH / topics.length);
  const extraCount = A0_FINAL_TEST_LENGTH - baseQuota * topics.length;

  // Кто получит дополнительный вопрос (при 25 вопросах и 12 темах — одна случайная тема).
  const extraOrder = shuffle(
    topics.map((topic) => topic.lessonSlug),
    rng,
  );
  const quota = new Map<string, number>();
  extraOrder.forEach((lessonSlug, index) => {
    quota.set(lessonSlug, baseQuota + (index < extraCount ? 1 : 0));
  });

  const selected: A0FinalTestQuestion[] = [];
  const usedPrompts = new Set<string>();

  for (const topic of topics) {
    const pool = shuffle(
      A0_FINAL_TEST_BANK.filter((question) => question.lessonSlug === topic.lessonSlug),
      rng,
    );
    let need = quota.get(topic.lessonSlug) ?? 0;
    for (const question of pool) {
      if (need <= 0) {
        break;
      }
      const key = normalizePrompt(question.prompt);
      if (usedPrompts.has(key)) {
        continue;
      }
      usedPrompts.add(key);
      selected.push(question);
      need -= 1;
    }
    // Страховка: если в теме вдруг не хватило вопросов с уникальными формулировками.
    if (need > 0) {
      for (const question of pool) {
        if (need <= 0) {
          break;
        }
        if (selected.includes(question)) {
          continue;
        }
        selected.push(question);
        need -= 1;
      }
    }
  }

  return shuffle(selected, rng).map((question) => {
    const options = shuffle(
      question.options.map((text, index) => ({ text, isCorrect: index === question.correctIndex })),
      rng,
    );
    return {
      ...question,
      options: options.map((option) => option.text),
      correctIndex: options.findIndex((option) => option.isCorrect),
    };
  });
}

export function summarizeA0FinalTest(
  questions: A0FinalTestQuestion[],
  answers: A0FinalTestAnswer[],
): A0FinalTestSummary {
  const byTopic: A0FinalTestTopicResult[] = A0_FINAL_TEST_TOPICS.map((topic) => ({
    lessonSlug: topic.lessonSlug,
    topicTitle: topic.topicTitle,
    correct: 0,
    total: 0,
  }));
  const bySlug = new Map(byTopic.map((row) => [row.lessonSlug, row]));

  let correctCount = 0;
  for (const answer of answers) {
    const row = bySlug.get(answer.question.lessonSlug);
    if (row) {
      row.total += 1;
      if (answer.correct) {
        row.correct += 1;
      }
    }
    if (answer.correct) {
      correctCount += 1;
    }
  }

  const total = questions.length;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const level: A0FinalTestLevel = percent >= 90 ? "excellent" : percent >= 70 ? "good" : "keep-going";

  return {
    correctCount,
    total,
    percent,
    level,
    byTopic,
    weakTopics: byTopic.filter((row) => row.total > 0 && row.correct < row.total),
  };
}

export const A0_FINAL_TEST_LEVELS: Record<
  A0FinalTestLevel,
  { title: string; description: string }
> = {
  excellent: {
    title: "Отлично! Курс A0 освоен",
    description:
      "Ты уверенно отвечаешь почти на все вопросы по всем темам. Если хочешь проверить себя ещё раз — пройди тест заново: вопросы и порядок вариантов каждый раз новые.",
  },
  good: {
    title: "Хороший результат!",
    description:
      "Большинство тем уже на хорошем уровне. Ниже видно, где есть ошибки: загляни в уроки по этим темам и попробуй пройти тест ещё раз — новый набор вопросов будет другим.",
  },
  "keep-going": {
    title: "Есть над чем поработать",
    description:
      "Не переживай: тест охватывает весь курс A0 целиком. Начни с тем, где были ошибки, — уроки, словарь и чек-лист помогут подтянуть материал, а тест можно пройти ещё раз.",
  },
};
