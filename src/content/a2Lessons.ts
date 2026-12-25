// Уроки уровня A2: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест A2) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { STORY_TIME_LESSON } from "./a2LessonsStoryTime";
import { EXPERIENCES_LESSON } from "./a2LessonsExperiences";
import { THEN_AND_NOW_LESSON } from "./a2LessonsThenAndNow";
import { FUTURE_PREDICTIONS_LESSON } from "./a2LessonsFuturePredictions";
import { IF_CONDITIONS_LESSON } from "./a2LessonsIfConditions";
import { RULES_ADVICE_LESSON } from "./a2LessonsRulesAdvice";
import { COMPARE_THINGS_LESSON } from "./a2LessonsCompareThings";
import { SUPERLATIVES_LESSON } from "./a2LessonsSuperlatives";
import { ADVERBS_MANNER_LESSON } from "./a2LessonsAdverbsManner";
import { FEELINGS_PEOPLE_LESSON } from "./a2LessonsFeelingsPeople";
import { SHOPPING_ONLINE_LESSON } from "./a2LessonsShoppingOnline";
import { FOOD_RECIPES_LESSON } from "./a2LessonsFoodRecipes";
import { TECHNOLOGY_LESSON } from "./a2LessonsTechnology";
import { CITY_COUNTRY_LESSON } from "./a2LessonsCityCountry";
import { ENTERTAINMENT_LESSON } from "./a2LessonsEntertainment";
import { WORLD_NATURE_LESSON } from "./a2LessonsWorldNature";

export type { CourseLesson as A2Lesson, LessonBlock } from "./courseTypes";

export const A2_LESSONS: Record<string, CourseLesson> = {
  "story-time": STORY_TIME_LESSON,
  "experiences": EXPERIENCES_LESSON,
  "then-and-now": THEN_AND_NOW_LESSON,
  "future-predictions": FUTURE_PREDICTIONS_LESSON,
  "if-conditions": IF_CONDITIONS_LESSON,
  "rules-advice": RULES_ADVICE_LESSON,
  "compare-things": COMPARE_THINGS_LESSON,
  "superlatives": SUPERLATIVES_LESSON,
  "adverbs-manner": ADVERBS_MANNER_LESSON,
  "feelings-people": FEELINGS_PEOPLE_LESSON,
  "shopping-online": SHOPPING_ONLINE_LESSON,
  "food-recipes": FOOD_RECIPES_LESSON,
  "technology": TECHNOLOGY_LESSON,
  "city-country": CITY_COUNTRY_LESSON,
  "entertainment": ENTERTAINMENT_LESSON,
  "world-nature": WORLD_NATURE_LESSON,
};

export function getA2Lesson(slug: string): CourseLesson | undefined {
  return A2_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
