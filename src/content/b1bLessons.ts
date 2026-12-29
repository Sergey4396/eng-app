// Уроки уровня B1.2: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест B1.2) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { HOW_IT_HAPPENED_LESSON } from "./b1bLessonsHowItHappened";
import { LIFE_EXPERIENCE_LESSON } from "./b1bLessonsLifeExperience";
import { USED_TO_NOW_LESSON } from "./b1bLessonsUsedToNow";
import { FUTURE_PLANS_LESSON } from "./b1bLessonsFuturePlans";
import { PREDICTIONS_PROBABILITY_LESSON } from "./b1bLessonsPredictionsProbability";
import { CONDITIONS_CONSEQUENCES_LESSON } from "./b1bLessonsConditionsConsequences";
import { RULES_OBLIGATIONS_LESSON } from "./b1bLessonsRulesObligations";
import { ADVICE_PROBLEMS_LESSON } from "./b1bLessonsAdviceProblems";
import { DEDUCTIONS_GUESSES_LESSON } from "./b1bLessonsDeductionsGuesses";
import { INVENTIONS_DISCOVERIES_LESSON } from "./b1bLessonsInventionsDiscoveries";
import { REPORTED_SPEECH_LESSON } from "./b1bLessonsReportedSpeech";
import { PLACES_SIGHTS_LESSON } from "./b1bLessonsPlacesSights";
import { BOOKS_FILMS_MUSIC_LESSON } from "./b1bLessonsBooksFilmsMusic";
import { SCIENCE_TECHNOLOGY_LESSON } from "./b1bLessonsScienceTechnology";
import { PLANET_FUTURE_LESSON } from "./b1bLessonsPlanetFuture";
import { HEALTH_LIFESTYLE_LESSON } from "./b1bLessonsHealthLifestyle";

export type { CourseLesson as B1BLesson, LessonBlock } from "./courseTypes";

export const B1B_LESSONS: Record<string, CourseLesson> = {
  "how-it-happened": HOW_IT_HAPPENED_LESSON,
  "life-experience": LIFE_EXPERIENCE_LESSON,
  "used-to-now": USED_TO_NOW_LESSON,
  "future-plans": FUTURE_PLANS_LESSON,
  "predictions-probability": PREDICTIONS_PROBABILITY_LESSON,
  "conditions-consequences": CONDITIONS_CONSEQUENCES_LESSON,
  "rules-obligations": RULES_OBLIGATIONS_LESSON,
  "advice-problems": ADVICE_PROBLEMS_LESSON,
  "deductions-guesses": DEDUCTIONS_GUESSES_LESSON,
  "inventions-discoveries": INVENTIONS_DISCOVERIES_LESSON,
  "reported-speech": REPORTED_SPEECH_LESSON,
  "places-sights": PLACES_SIGHTS_LESSON,
  "books-films-music": BOOKS_FILMS_MUSIC_LESSON,
  "science-technology": SCIENCE_TECHNOLOGY_LESSON,
  "planet-future": PLANET_FUTURE_LESSON,
  "health-lifestyle": HEALTH_LIFESTYLE_LESSON,
};

export function getB1BLesson(slug: string): CourseLesson | undefined {
  return B1B_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
