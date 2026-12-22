// Уроки уровня A1: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест A1) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { ABOUT_ME_LESSON } from "./a1LessonsAboutMe";
import { FAMILY_FRIENDS_LESSON } from "./a1LessonsFamilyFriends";
import { CLOTHES_THINGS_LESSON } from "./a1LessonsClothesThings";
import { MY_DAY_LESSON } from "./a1LessonsMyDay";
import { MY_HOME_LESSON } from "./a1LessonsMyHome";
import { FOOD_DRINKS_LESSON } from "./a1LessonsFoodDrinks";
import { PLACES_TOWN_LESSON } from "./a1LessonsPlacesTown";
import { SHOPPING_MONEY_LESSON } from "./a1LessonsShoppingMoney";
import { TRANSPORT_TRAVEL_LESSON } from "./a1LessonsTransportTravel";
import { WEATHER_SEASONS_LESSON } from "./a1LessonsWeatherSeasons";
import { SCHOOL_WORK_LESSON } from "./a1LessonsSchoolWork";
import { HOBBIES_FREE_TIME_LESSON } from "./a1LessonsHobbiesFreeTime";
import { BODY_HEALTH_LESSON } from "./a1LessonsBodyHealth";
import { HOLIDAYS_DATES_LESSON } from "./a1LessonsHolidaysDates";
import { YESTERDAY_PAST_LESSON } from "./a1LessonsYesterdayPast";
import { PLANS_FUTURE_LESSON } from "./a1LessonsPlansFuture";

export type { CourseLesson as A1Lesson, LessonBlock } from "./courseTypes";

export const A1_LESSONS: Record<string, CourseLesson> = {
  "about-me": ABOUT_ME_LESSON,
  "family-friends": FAMILY_FRIENDS_LESSON,
  "clothes-things": CLOTHES_THINGS_LESSON,
  "my-day": MY_DAY_LESSON,
  "my-home": MY_HOME_LESSON,
  "food-drinks": FOOD_DRINKS_LESSON,
  "places-town": PLACES_TOWN_LESSON,
  "shopping-money": SHOPPING_MONEY_LESSON,
  "transport-travel": TRANSPORT_TRAVEL_LESSON,
  "weather-seasons": WEATHER_SEASONS_LESSON,
  "school-work": SCHOOL_WORK_LESSON,
  "hobbies-free-time": HOBBIES_FREE_TIME_LESSON,
  "body-health": BODY_HEALTH_LESSON,
  "holidays-dates": HOLIDAYS_DATES_LESSON,
  "yesterday-past": YESTERDAY_PAST_LESSON,
  "plans-future": PLANS_FUTURE_LESSON,
};

export function getA1Lesson(slug: string): CourseLesson | undefined {
  return A1_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
