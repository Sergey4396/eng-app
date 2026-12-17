import topicsData from "@/content/topics.json";

export type EnglishLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type Word = {
  id: string;
  en: string;
  ru: string;
  /** Пример употребления на английском. */
  example?: string;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
  level: EnglishLevel;
  /** Платный ли контент. Пока все темы бесплатные. */
  isPremium: boolean;
  words: Word[];
};

const topics: Topic[] = topicsData as Topic[];

/**
 * Единственная точка входа для UI к учебному контенту.
 * Сейчас читает локальный JSON (попадает в статический бандл).
 * Когда появятся платные материалы, источник можно будет заменить
 * на Supabase / Edge Function, не трогая экраны.
 */
export function getTopics(): Topic[] {
  return topics;
}

export function getTopic(id: string): Topic | undefined {
  return topics.find((topic) => topic.id === id);
}
