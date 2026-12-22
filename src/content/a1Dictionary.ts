// «Словарь A1»: все слова курса по темам.
// id слов — dict-a1-<тема>-<ключ> (префикс a1- разводит их со словарём A0 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { ABOUT_ME_TOPIC } from "./a1DictionaryAboutMe";
import { FAMILY_FRIENDS_TOPIC } from "./a1DictionaryFamilyFriends";
import { CLOTHES_THINGS_TOPIC } from "./a1DictionaryClothesThings";
import { MY_DAY_TOPIC } from "./a1DictionaryMyDay";
import { MY_HOME_TOPIC } from "./a1DictionaryMyHome";
import { FOOD_DRINKS_TOPIC } from "./a1DictionaryFoodDrinks";
import { PLACES_TOWN_TOPIC } from "./a1DictionaryPlacesTown";
import { SHOPPING_MONEY_TOPIC } from "./a1DictionaryShoppingMoney";
import { TRANSPORT_TRAVEL_TOPIC } from "./a1DictionaryTransportTravel";
import { WEATHER_SEASONS_TOPIC } from "./a1DictionaryWeatherSeasons";
import { SCHOOL_WORK_TOPIC } from "./a1DictionarySchoolWork";
import { HOBBIES_FREE_TIME_TOPIC } from "./a1DictionaryHobbiesFreeTime";
import { BODY_HEALTH_TOPIC } from "./a1DictionaryBodyHealth";
import { HOLIDAYS_DATES_TOPIC } from "./a1DictionaryHolidaysDates";
import { YESTERDAY_PAST_TOPIC } from "./a1DictionaryYesterdayPast";
import { PLANS_FUTURE_TOPIC } from "./a1DictionaryPlansFuture";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const A1_DICTIONARY_TOPICS: DictionaryTopic[] = [
  ABOUT_ME_TOPIC,
  FAMILY_FRIENDS_TOPIC,
  CLOTHES_THINGS_TOPIC,
  MY_DAY_TOPIC,
  MY_HOME_TOPIC,
  FOOD_DRINKS_TOPIC,
  PLACES_TOWN_TOPIC,
  SHOPPING_MONEY_TOPIC,
  TRANSPORT_TRAVEL_TOPIC,
  WEATHER_SEASONS_TOPIC,
  SCHOOL_WORK_TOPIC,
  HOBBIES_FREE_TIME_TOPIC,
  BODY_HEALTH_TOPIC,
  HOLIDAYS_DATES_TOPIC,
  YESTERDAY_PAST_TOPIC,
  PLANS_FUTURE_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "a1-"));

export const A1_DICTIONARY_TOTAL_WORDS = A1_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getA1DictionaryTopic(slug: string): DictionaryTopic | undefined {
  return A1_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа A1 (slug темы A1 → slug'и тем словаря). */
export const A1_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  A1_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
