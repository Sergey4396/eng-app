// «Словарь B1.2»: все слова курса по темам.
// id слов — dict-b1b-<тема>-<ключ> (префикс b1b- разводит их со словарями A0–A2 и B1.1 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { HOW_IT_HAPPENED_TOPIC } from "./b1bDictionaryHowItHappened";
import { LIFE_EXPERIENCE_TOPIC } from "./b1bDictionaryLifeExperience";
import { USED_TO_NOW_TOPIC } from "./b1bDictionaryUsedToNow";
import { FUTURE_PLANS_TOPIC } from "./b1bDictionaryFuturePlans";
import { PREDICTIONS_PROBABILITY_TOPIC } from "./b1bDictionaryPredictionsProbability";
import { CONDITIONS_CONSEQUENCES_TOPIC } from "./b1bDictionaryConditionsConsequences";
import { RULES_OBLIGATIONS_TOPIC } from "./b1bDictionaryRulesObligations";
import { ADVICE_PROBLEMS_TOPIC } from "./b1bDictionaryAdviceProblems";
import { DEDUCTIONS_GUESSES_TOPIC } from "./b1bDictionaryDeductionsGuesses";
import { INVENTIONS_DISCOVERIES_TOPIC } from "./b1bDictionaryInventionsDiscoveries";
import { REPORTED_SPEECH_TOPIC } from "./b1bDictionaryReportedSpeech";
import { PLACES_SIGHTS_TOPIC } from "./b1bDictionaryPlacesSights";
import { BOOKS_FILMS_MUSIC_TOPIC } from "./b1bDictionaryBooksFilmsMusic";
import { SCIENCE_TECHNOLOGY_TOPIC } from "./b1bDictionaryScienceTechnology";
import { PLANET_FUTURE_TOPIC } from "./b1bDictionaryPlanetFuture";
import { HEALTH_LIFESTYLE_TOPIC } from "./b1bDictionaryHealthLifestyle";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const B1B_DICTIONARY_TOPICS: DictionaryTopic[] = [
  HOW_IT_HAPPENED_TOPIC,
  LIFE_EXPERIENCE_TOPIC,
  USED_TO_NOW_TOPIC,
  FUTURE_PLANS_TOPIC,
  PREDICTIONS_PROBABILITY_TOPIC,
  CONDITIONS_CONSEQUENCES_TOPIC,
  RULES_OBLIGATIONS_TOPIC,
  ADVICE_PROBLEMS_TOPIC,
  DEDUCTIONS_GUESSES_TOPIC,
  INVENTIONS_DISCOVERIES_TOPIC,
  REPORTED_SPEECH_TOPIC,
  PLACES_SIGHTS_TOPIC,
  BOOKS_FILMS_MUSIC_TOPIC,
  SCIENCE_TECHNOLOGY_TOPIC,
  PLANET_FUTURE_TOPIC,
  HEALTH_LIFESTYLE_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "b1b-"));

export const B1B_DICTIONARY_TOTAL_WORDS = B1B_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getB1BDictionaryTopic(slug: string): DictionaryTopic | undefined {
  return B1B_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа B1.2 (slug темы B1.2 → slug'и тем словаря). */
export const B1B_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  B1B_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
