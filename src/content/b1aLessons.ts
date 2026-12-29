// Уроки уровня B1.1: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест B1.1) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { PEOPLE_IMPRESSIONS_LESSON } from "./b1aLessonsPeopleImpressions";
import { FRIENDS_RELATIONSHIPS_LESSON } from "./b1aLessonsFriendsRelationships";
import { FEELINGS_EMOTIONS_LESSON } from "./b1aLessonsFeelingsEmotions";
import { EDUCATION_LESSON } from "./b1aLessonsEducation";
import { WORK_CAREER_LESSON } from "./b1aLessonsWorkCareer";
import { MONEY_SHOPPING_LESSON } from "./b1aLessonsMoneyShopping";
import { TECHNOLOGY_GADGETS_LESSON } from "./b1aLessonsTechnologyGadgets";
import { MEDIA_NEWS_LESSON } from "./b1aLessonsMediaNews";
import { COMMUNICATION_LESSON } from "./b1aLessonsCommunication";
import { HOME_LIVING_LESSON } from "./b1aLessonsHomeLiving";
import { FOOD_HEALTHY_EATING_LESSON } from "./b1aLessonsFoodHealthyEating";
import { SPORT_FITNESS_LESSON } from "./b1aLessonsSportFitness";
import { TRAVEL_HOLIDAYS_LESSON } from "./b1aLessonsTravelHolidays";
import { CITY_TRANSPORT_LESSON } from "./b1aLessonsCityTransport";
import { NATURE_ENVIRONMENT_LESSON } from "./b1aLessonsNatureEnvironment";
import { CULTURE_CELEBRATIONS_LESSON } from "./b1aLessonsCultureCelebrations";

export type { CourseLesson as B1ALesson, LessonBlock } from "./courseTypes";

export const B1A_LESSONS: Record<string, CourseLesson> = {
  "people-impressions": PEOPLE_IMPRESSIONS_LESSON,
  "friends-relationships": FRIENDS_RELATIONSHIPS_LESSON,
  "feelings-emotions": FEELINGS_EMOTIONS_LESSON,
  "education": EDUCATION_LESSON,
  "work-career": WORK_CAREER_LESSON,
  "money-shopping": MONEY_SHOPPING_LESSON,
  "technology-gadgets": TECHNOLOGY_GADGETS_LESSON,
  "media-news": MEDIA_NEWS_LESSON,
  "communication": COMMUNICATION_LESSON,
  "home-living": HOME_LIVING_LESSON,
  "food-healthy-eating": FOOD_HEALTHY_EATING_LESSON,
  "sport-fitness": SPORT_FITNESS_LESSON,
  "travel-holidays": TRAVEL_HOLIDAYS_LESSON,
  "city-transport": CITY_TRANSPORT_LESSON,
  "nature-environment": NATURE_ENVIRONMENT_LESSON,
  "culture-celebrations": CULTURE_CELEBRATIONS_LESSON,
};

export function getB1ALesson(slug: string): CourseLesson | undefined {
  return B1A_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
