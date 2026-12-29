// «Словарь B1.1»: все слова курса по темам.
// id слов — dict-b1a-<тема>-<ключ> (префикс b1a- разводит их со словарями A0–A2 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { PEOPLE_IMPRESSIONS_TOPIC } from "./b1aDictionaryPeopleImpressions";
import { FRIENDS_RELATIONSHIPS_TOPIC } from "./b1aDictionaryFriendsRelationships";
import { FEELINGS_EMOTIONS_TOPIC } from "./b1aDictionaryFeelingsEmotions";
import { EDUCATION_TOPIC } from "./b1aDictionaryEducation";
import { WORK_CAREER_TOPIC } from "./b1aDictionaryWorkCareer";
import { MONEY_SHOPPING_TOPIC } from "./b1aDictionaryMoneyShopping";
import { TECHNOLOGY_GADGETS_TOPIC } from "./b1aDictionaryTechnologyGadgets";
import { MEDIA_NEWS_TOPIC } from "./b1aDictionaryMediaNews";
import { COMMUNICATION_TOPIC } from "./b1aDictionaryCommunication";
import { HOME_LIVING_TOPIC } from "./b1aDictionaryHomeLiving";
import { FOOD_HEALTHY_EATING_TOPIC } from "./b1aDictionaryFoodHealthyEating";
import { SPORT_FITNESS_TOPIC } from "./b1aDictionarySportFitness";
import { TRAVEL_HOLIDAYS_TOPIC } from "./b1aDictionaryTravelHolidays";
import { CITY_TRANSPORT_TOPIC } from "./b1aDictionaryCityTransport";
import { NATURE_ENVIRONMENT_TOPIC } from "./b1aDictionaryNatureEnvironment";
import { CULTURE_CELEBRATIONS_TOPIC } from "./b1aDictionaryCultureCelebrations";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const B1A_DICTIONARY_TOPICS: DictionaryTopic[] = [
  PEOPLE_IMPRESSIONS_TOPIC,
  FRIENDS_RELATIONSHIPS_TOPIC,
  FEELINGS_EMOTIONS_TOPIC,
  EDUCATION_TOPIC,
  WORK_CAREER_TOPIC,
  MONEY_SHOPPING_TOPIC,
  TECHNOLOGY_GADGETS_TOPIC,
  MEDIA_NEWS_TOPIC,
  COMMUNICATION_TOPIC,
  HOME_LIVING_TOPIC,
  FOOD_HEALTHY_EATING_TOPIC,
  SPORT_FITNESS_TOPIC,
  TRAVEL_HOLIDAYS_TOPIC,
  CITY_TRANSPORT_TOPIC,
  NATURE_ENVIRONMENT_TOPIC,
  CULTURE_CELEBRATIONS_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "b1a-"));

export const B1A_DICTIONARY_TOTAL_WORDS = B1A_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getB1ADictionaryTopic(slug: string): DictionaryTopic | undefined {
  return B1A_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа B1.1 (slug темы B1.1 → slug'и тем словаря). */
export const B1A_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  B1A_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
