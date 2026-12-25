// «Словарь A2»: все слова курса по темам.
// id слов — dict-a2-<тема>-<ключ> (префикс a2- разводит их со словарями A0 и A1 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { STORY_TIME_TOPIC } from "./a2DictionaryStoryTime";
import { EXPERIENCES_TOPIC } from "./a2DictionaryExperiences";
import { THEN_AND_NOW_TOPIC } from "./a2DictionaryThenAndNow";
import { FUTURE_PREDICTIONS_TOPIC } from "./a2DictionaryFuturePredictions";
import { IF_CONDITIONS_TOPIC } from "./a2DictionaryIfConditions";
import { RULES_ADVICE_TOPIC } from "./a2DictionaryRulesAdvice";
import { COMPARE_THINGS_TOPIC } from "./a2DictionaryCompareThings";
import { SUPERLATIVES_TOPIC } from "./a2DictionarySuperlatives";
import { ADVERBS_MANNER_TOPIC } from "./a2DictionaryAdverbsManner";
import { FEELINGS_PEOPLE_TOPIC } from "./a2DictionaryFeelingsPeople";
import { SHOPPING_ONLINE_TOPIC } from "./a2DictionaryShoppingOnline";
import { FOOD_RECIPES_TOPIC } from "./a2DictionaryFoodRecipes";
import { TECHNOLOGY_TOPIC } from "./a2DictionaryTechnology";
import { CITY_COUNTRY_TOPIC } from "./a2DictionaryCityCountry";
import { ENTERTAINMENT_TOPIC } from "./a2DictionaryEntertainment";
import { WORLD_NATURE_TOPIC } from "./a2DictionaryWorldNature";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const A2_DICTIONARY_TOPICS: DictionaryTopic[] = [
  STORY_TIME_TOPIC,
  EXPERIENCES_TOPIC,
  THEN_AND_NOW_TOPIC,
  FUTURE_PREDICTIONS_TOPIC,
  IF_CONDITIONS_TOPIC,
  RULES_ADVICE_TOPIC,
  COMPARE_THINGS_TOPIC,
  SUPERLATIVES_TOPIC,
  ADVERBS_MANNER_TOPIC,
  FEELINGS_PEOPLE_TOPIC,
  SHOPPING_ONLINE_TOPIC,
  FOOD_RECIPES_TOPIC,
  TECHNOLOGY_TOPIC,
  CITY_COUNTRY_TOPIC,
  ENTERTAINMENT_TOPIC,
  WORLD_NATURE_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "a2-"));

export const A2_DICTIONARY_TOTAL_WORDS = A2_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getA2DictionaryTopic(slug: string): DictionaryTopic | undefined {
  return A2_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа A2 (slug темы A2 → slug'и тем словаря). */
export const A2_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  A2_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
