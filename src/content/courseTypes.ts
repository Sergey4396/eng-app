// Общие типы и хелперы для учебных курсов (A0, A1, …).
// Контент A0 лежит в a0*.ts и использует те же структуры; здесь — общие имена и компактные
// конструкторы блоков/заданий, чтобы файлы уроков A1 было проще писать и читать.

import type {
  LessonBlock,
  LessonQuizQuestion,
  LessonTableRow,
  LessonTask,
  LessonTaskKind,
  A0Lesson,
} from "./a0Lessons";
import type { DictionaryTopic } from "./a0DictionaryShared";

export type {
  LessonBlock,
  LessonQuizQuestion,
  LessonTableRow,
  LessonTask,
  LessonTaskKind,
  LessonSection,
} from "./a0Lessons";
export type CourseLesson = A0Lesson;
export type {
  DictionaryTopicData,
  DictionaryTopic,
  DictionaryWordData,
  DictionaryWord,
} from "./a0DictionaryShared";
export { word, buildDictionaryTopic } from "./a0DictionaryShared";

// ---------- Конструкторы блоков урока ----------

export function p(text: string): LessonBlock {
  return { type: "paragraph", text };
}

export function note(text: string): LessonBlock {
  return { type: "note", text };
}

export function list(items: string[], ordered = false): LessonBlock {
  return { type: "list", items, ...(ordered ? { ordered: true } : {}) };
}

/** Таблица: строки — либо массив ячеек, либо { cells, audio } для кнопок озвучки. */
export function table(
  headers: string[],
  rows: Array<string[] | { cells: string[]; audio?: string[] }>,
): LessonBlock {
  return {
    type: "table",
    headers,
    rows: rows.map((row): LessonTableRow => (Array.isArray(row) ? { cells: row } : row)),
  };
}

export function q(
  prompt: string,
  options: string[],
  correct: number,
  explain?: string,
): LessonQuizQuestion {
  return { prompt, options, correct, ...(explain ? { explain } : {}) };
}

export function quiz(questions: LessonQuizQuestion[], title?: string): LessonBlock {
  return { type: "quiz", questions, ...(title ? { title } : {}) };
}

type TaskExtra = Partial<Omit<LessonTask, "id" | "title" | "kind" | "duration" | "body">>;

/** Практическое задание. id должен быть уникальным внутри раздела (listen-1, speak-1, …). */
export function task(
  id: string,
  title: string,
  kind: LessonTaskKind,
  duration: string,
  body: string,
  extra?: TaskExtra,
): LessonTask {
  return { id, title, kind, duration, body, ...(extra ?? {}) };
}

// ---------- Описание курса для универсальных компонентов ----------

export type CourseId = "a0" | "a1" | "a2" | "b1a" | "b1b" | "b2a" | "b2b";

export type CourseItem = {
  id: string;
  text: string;
  example?: string;
};

export type CourseGroup = {
  slug: string;
  title: string;
  description: string;
  items: CourseItem[];
};

export type FinalTestLevel = "excellent" | "good" | "keep-going";

export type FinalTestLevelCopy = {
  title: string;
  description: string;
};

export type CourseConfig = {
  id: CourseId;
  /** Подпись уровня: «A0», «A1». */
  level: string;
  hub: {
    eyebrow: string;
    title: string;
    /** Вступление на странице курса. Шаблон: {groups} — число тем, {items} — пунктов чек-листа. */
    intro: string;
    completeMessage: string;
    /** Текст карточки итогового теста. Шаблон: {lessons} — число уроков. */
    finalTestCardText: string;
    dictionaryCardText: string;
  };
  dictionary: {
    intro: string;
  };
  finalTest: {
    storageKey: string;
    title: string;
    /** Вступление итогового теста. Шаблон: {length} — вопросов, {topics} — тем. */
    intro: string;
    levels: Record<FinalTestLevel, FinalTestLevelCopy>;
  };
  /** Ссылки на соседние уровни (A1 → A2, A2 → A1 и т. п.). */
  related: Array<{ href: string; label: string }>;
  groups: CourseGroup[];
  totalItems: number;
  lessons: Record<string, CourseLesson>;
  dictionaryTopics: DictionaryTopic[];
  dictionaryTotalWords: number;
  /** slug темы чек-листа → slug'и тем словаря, дополняющих её. */
  groupDictionaryTopics: Record<string, string[]>;
  /** Сколько вопросов в банке итогового теста (собирается из мини-тестов уроков). */
  finalTestBankSize: number;
};

/** Подставить значения в шаблон вида «Здесь {groups} тем и {items} пунктов». */
export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}
