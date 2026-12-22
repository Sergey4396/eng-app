// Ключи прогресса по шагам учебных материалов: «itemId::stepId» → true (сделано).
// Используются в useLearningProgress (localStorage + Supabase learning_progress).

/** Специальный шаг: «не изучаю — уже знаю». */
export const SKIP_STEP_ID = "__skip";

export type LearningMarks = Record<string, boolean>;

export function progressKey(itemId: string, stepId: string): string {
  return `${itemId}::${stepId}`;
}
