// Общий прогресс курса A0 для страницы /a0/: чек-лист, практика уроков и словарь в одном месте,
// плюс подсказка, что открыть следующим («Продолжить»).

import { A0_GROUPS } from "@/content/a0";
import { DICTIONARY_TOPICS, DICTIONARY_TOTAL_WORDS } from "@/content/a0Dictionary";
import { getA0Lesson } from "@/content/a0Lessons";
import { countMarks, type ChecklistCounts, type ChecklistMarks } from "@/lib/checklist";

/** Совпадает с форматом ключей из useLearningProgress: «itemId::stepId». */
export type A0LearningMarks = Record<string, boolean>;

const SKIP_STEP = "__skip";

function learnKey(itemId: string, stepId: string): string {
  return `${itemId}::${stepId}`;
}

const ALL_A0_ITEM_IDS = A0_GROUPS.flatMap((group) => group.items.map((item) => item.id));

export type A0LessonsProgress = {
  lessonsCount: number;
  sectionsCount: number;
  /** Всего заданий в разделах, которые не помечены «уже знаю — не изучать». */
  totalTasks: number;
  doneTasks: number;
  skippedSections: number;
};

export type A0DictionaryProgress = {
  total: number;
  solid: number;
  soft: number;
  unknown: number;
  unmarked: number;
};

export type A0CourseProgress = {
  checklist: ChecklistCounts;
  lessons: A0LessonsProgress;
  dictionary: A0DictionaryProgress;
};

export type A0ContinueTarget = {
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

export function getA0CourseProgress(
  checklistMarks: ChecklistMarks,
  learnMarks: A0LearningMarks,
): A0CourseProgress {
  const checklist = countMarks(checklistMarks, ALL_A0_ITEM_IDS);

  let lessonsCount = 0;
  let sectionsCount = 0;
  let totalTasks = 0;
  let doneTasks = 0;
  let skippedSections = 0;

  for (const group of A0_GROUPS) {
    const lesson = getA0Lesson(group.slug);
    if (!lesson) {
      continue;
    }
    lessonsCount += 1;
    sectionsCount += lesson.sections.length;
    for (const section of lesson.sections) {
      if (learnMarks[learnKey(section.itemId, SKIP_STEP)]) {
        skippedSections += 1;
        continue;
      }
      totalTasks += section.tasks.length;
      for (const task of section.tasks) {
        if (learnMarks[learnKey(section.itemId, task.id)]) {
          doneTasks += 1;
        }
      }
    }
  }

  let solid = 0;
  let soft = 0;
  let unknown = 0;
  for (const topic of DICTIONARY_TOPICS) {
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
      total: DICTIONARY_TOTAL_WORDS,
      solid,
      soft,
      unknown,
      unmarked: DICTIONARY_TOTAL_WORDS - solid - soft - unknown,
    },
  };
}

/**
 * Что предложить открыть следующим:
 * 1) первый невыполненный раздел урока (по порядку курса, пропуская «не изучаю»);
 * 2) словарь, пока не все слова отмечены «знаю твёрдо»;
 * 3) первую тему чек-листа, где есть пункты не на «знаю твёрдо»;
 * 4) если всё пройдено — null (все уроки, словарь и чек-лист на твёрдую).
 */
export function getA0ContinueTarget(
  checklistMarks: ChecklistMarks,
  learnMarks: A0LearningMarks,
  progress: A0CourseProgress,
): A0ContinueTarget | null {
  for (const group of A0_GROUPS) {
    const lesson = getA0Lesson(group.slug);
    if (!lesson) {
      continue;
    }
    for (let index = 0; index < lesson.sections.length; index += 1) {
      const section = lesson.sections[index];
      if (learnMarks[learnKey(section.itemId, SKIP_STEP)]) {
        continue;
      }
      const remaining = section.tasks.filter(
        (task) => !learnMarks[learnKey(section.itemId, task.id)],
      ).length;
      if (remaining > 0) {
        return {
          kind: "lesson",
          href: `/a0/${lesson.slug}/lesson/#${section.itemId}`,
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
      href: "/a0/dictionary/",
      eyebrow: "Продолжить словарь",
      title: "Словарь A0",
      subtitle: `Твёрдо знаю ${dictionary.solid} из ${dictionary.total} · осталось ${left} ${plural(left, "слово", "слова", "слов")}`,
    };
  }

  if (progress.checklist.solid < progress.checklist.total) {
    const group = A0_GROUPS.find((item) =>
      item.items.some((check) => checklistMarks[check.id] !== 3),
    );
    if (group) {
      return {
        kind: "checklist",
        href: `/a0/${group.slug}/`,
        eyebrow: "Пройти чек-лист",
        title: `Тема «${group.title}»`,
        subtitle: "Отметь, что уже знаешь твёрдо",
      };
    }
  }

  return null;
}
