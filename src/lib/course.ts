// Универсальный движок курса (A0, A1, …): прогресс по чек-листу, урокам и словарю,
// подсказка «Продолжить» и итоговый тест, который собирается из мини-тестов уроков.

import type {
  CourseConfig,
  CourseGroup,
  CourseLesson,
  DictionaryTopic,
  FinalTestLevel,
} from "@/content/courseTypes";
import { countMarks, type ChecklistCounts, type ChecklistMarks } from "@/lib/checklist";
import { SKIP_STEP_ID, progressKey, type LearningMarks } from "@/lib/learningMarks";

// ---------- Прогресс курса ----------

export type CourseLessonsProgress = {
  lessonsCount: number;
  sectionsCount: number;
  /** Всего заданий в разделах, которые не помечены «уже знаю — не изучать». */
  totalTasks: number;
  doneTasks: number;
  skippedSections: number;
};

export type CourseDictionaryProgress = {
  total: number;
  solid: number;
  soft: number;
  unknown: number;
  unmarked: number;
};

export type CourseProgress = {
  checklist: ChecklistCounts;
  lessons: CourseLessonsProgress;
  dictionary: CourseDictionaryProgress;
};

export type CourseContinueTarget = {
  kind: "lesson" | "dictionary" | "checklist";
  href: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

function plural(count: number, one: string, few: string, many: string): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return one;
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return few;
  }
  return many;
}

export function getCourseItemIds(course: CourseConfig): string[] {
  return course.groups.flatMap((group) => group.items.map((item) => item.id));
}

export function getCourseGroup(course: CourseConfig, slug: string): CourseGroup | undefined {
  return course.groups.find((group) => group.slug === slug);
}

export function getCourseLesson(course: CourseConfig, slug: string): CourseLesson | undefined {
  return course.lessons[slug];
}

export function getDictionaryTopicsForGroup(course: CourseConfig, groupSlug: string): DictionaryTopic[] {
  const bySlug = new Map(course.dictionaryTopics.map((topic) => [topic.slug, topic]));
  return (course.groupDictionaryTopics[groupSlug] ?? [])
    .map((slug) => bySlug.get(slug))
    .filter((topic): topic is DictionaryTopic => Boolean(topic));
}

export function getCourseProgress(
  course: CourseConfig,
  checklistMarks: ChecklistMarks,
  learnMarks: LearningMarks,
): CourseProgress {
  const checklist = countMarks(checklistMarks, getCourseItemIds(course));

  let lessonsCount = 0;
  let sectionsCount = 0;
  let totalTasks = 0;
  let doneTasks = 0;
  let skippedSections = 0;

  for (const group of course.groups) {
    const lesson = course.lessons[group.slug];
    if (!lesson) {
      continue;
    }
    lessonsCount += 1;
    sectionsCount += lesson.sections.length;
    for (const section of lesson.sections) {
      if (learnMarks[progressKey(section.itemId, SKIP_STEP_ID)]) {
        skippedSections += 1;
        continue;
      }
      totalTasks += section.tasks.length;
      for (const task of section.tasks) {
        if (learnMarks[progressKey(section.itemId, task.id)]) {
          doneTasks += 1;
        }
      }
    }
  }

  let solid = 0;
  let soft = 0;
  let unknown = 0;
  for (const topic of course.dictionaryTopics) {
    for (const item of topic.words) {
      const value = checklistMarks[item.id];
      if (value === 3) {
        solid += 1;
      } else if (value === 2) {
        soft += 1;
      } else if (value === 1) {
        unknown += 1;
      }
    }
  }

  return {
    checklist,
    lessons: { lessonsCount, sectionsCount, totalTasks, doneTasks, skippedSections },
    dictionary: {
      total: course.dictionaryTotalWords,
      solid,
      soft,
      unknown,
      unmarked: course.dictionaryTotalWords - solid - soft - unknown,
    },
  };
}

/**
 * Что предложить открыть следующим:
 * 1) первый невыполненный раздел урока (по порядку курса, пропуская «не изучаю»);
 * 2) словарь, пока не все слова отмечены «знаю твёрдо»;
 * 3) первую тему чек-листа, где есть пункты не на «знаю твёрдо»;
 * 4) если всё пройдено — null.
 */
export function getCourseContinueTarget(
  course: CourseConfig,
  checklistMarks: ChecklistMarks,
  learnMarks: LearningMarks,
  progress: CourseProgress,
): CourseContinueTarget | null {
  const base = `/${course.id}`;

  for (const group of course.groups) {
    const lesson = course.lessons[group.slug];
    if (!lesson) {
      continue;
    }
    for (let index = 0; index < lesson.sections.length; index += 1) {
      const section = lesson.sections[index];
      if (learnMarks[progressKey(section.itemId, SKIP_STEP_ID)]) {
        continue;
      }
      const remaining = section.tasks.filter(
        (task) => !learnMarks[progressKey(section.itemId, task.id)],
      ).length;
      if (remaining > 0) {
        return {
          kind: "lesson",
          href: `${base}/${lesson.slug}/lesson/#${section.itemId}`,
          eyebrow: "Продолжить урок",
          title: section.title,
          subtitle: `Урок «${group.title}» · раздел ${index + 1} из ${lesson.sections.length} · осталось ${remaining} ${plural(remaining, "задание", "задания", "заданий")}`,
        };
      }
    }
  }

  const dictionary = progress.dictionary;
  if (dictionary.solid < dictionary.total) {
    const left = dictionary.total - dictionary.solid;
    return {
      kind: "dictionary",
      href: `${base}/dictionary/`,
      eyebrow: "Продолжить словарь",
      title: `Словарь ${course.level}`,
      subtitle: `Твёрдо знаю ${dictionary.solid} из ${dictionary.total} · осталось ${left} ${plural(left, "слово", "слова", "слов")}`,
    };
  }

  if (progress.checklist.solid < progress.checklist.total) {
    const group = course.groups.find((item) =>
      item.items.some((check) => checklistMarks[check.id] !== 3),
    );
    if (group) {
      return {
        kind: "checklist",
        href: `${base}/${group.slug}/`,
        eyebrow: "Пройти чек-лист",
        title: `Тема «${group.title}»`,
        subtitle: "Отметь, что уже знаешь твёрдо",
      };
    }
  }

  return null;
}

// ---------- Итоговый тест ----------

export type FinalTestQuestion = {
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

export type FinalTestAnswer = {
  question: FinalTestQuestion;
  selectedIndex: number;
  correct: boolean;
};

export type FinalTestTopicResult = {
  lessonSlug: string;
  topicTitle: string;
  correct: number;
  total: number;
};

export type FinalTestSummary = {
  correctCount: number;
  total: number;
  percent: number;
  level: FinalTestLevel;
  byTopic: FinalTestTopicResult[];
  weakTopics: FinalTestTopicResult[];
};

export const FINAL_TEST_LENGTH = 25;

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

/** Все вопросы мини-тестов курса (в порядке тем и разделов). */
export function buildFinalTestBank(course: CourseConfig): FinalTestQuestion[] {
  const bank: FinalTestQuestion[] = [];
  for (const group of course.groups) {
    const lesson = course.lessons[group.slug];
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

/** Темы курса, из которых собирается итоговый тест (в порядке чек-листа). */
export function getFinalTestTopics(course: CourseConfig): { lessonSlug: string; topicTitle: string }[] {
  return course.groups
    .filter((group) => Boolean(course.lessons[group.slug]))
    .map((group) => ({ lessonSlug: group.slug, topicTitle: group.title }));
}

/**
 * Собирает новый вариант итогового теста: FINAL_TEST_LENGTH вопросов, вопрос из каждой темы,
 * одинаковые формулировки не попадают в один тест, варианты ответа перемешаны.
 */
export function createFinalTest(
  course: CourseConfig,
  bank: FinalTestQuestion[],
  rng: Rng = Math.random,
): FinalTestQuestion[] {
  const topics = getFinalTestTopics(course);
  const baseQuota = Math.floor(FINAL_TEST_LENGTH / topics.length);
  const extraCount = FINAL_TEST_LENGTH - baseQuota * topics.length;

  const extraOrder = shuffle(
    topics.map((topic) => topic.lessonSlug),
    rng,
  );
  const quota = new Map<string, number>();
  extraOrder.forEach((lessonSlug, index) => {
    quota.set(lessonSlug, baseQuota + (index < extraCount ? 1 : 0));
  });

  const selected: FinalTestQuestion[] = [];
  const usedPrompts = new Set<string>();

  for (const topic of topics) {
    const pool = shuffle(
      bank.filter((question) => question.lessonSlug === topic.lessonSlug),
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

export function summarizeFinalTest(
  course: CourseConfig,
  questions: FinalTestQuestion[],
  answers: FinalTestAnswer[],
): FinalTestSummary {
  const byTopic: FinalTestTopicResult[] = getFinalTestTopics(course).map((topic) => ({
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
  const level: FinalTestLevel = percent >= 90 ? "excellent" : percent >= 70 ? "good" : "keep-going";

  return {
    correctCount,
    total,
    percent,
    level,
    byTopic,
    weakTopics: byTopic.filter((row) => row.total > 0 && row.correct < row.total),
  };
}
