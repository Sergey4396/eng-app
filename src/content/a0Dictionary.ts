// «Словарь A0»: все слова курса по темам.
// Каждое слово — это слово/фраза, британская транскрипция, перевод, пример с переводом и заметка.
// id слов (dict-<тема>-<ключ>) используются для отметок «знаю твёрдо / знаю, но не твёрдо / не знаю» в checklist_progress.

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { GREETINGS_TOPIC } from "./a0DictionaryGreetings";
import { ABOUT_ME_TOPIC } from "./a0DictionaryAboutMe";
import { PHRASES_TOPIC } from "./a0DictionaryPhrases";
import { NUMBERS_TIME_TOPIC } from "./a0DictionaryNumbersTime";
import { FAMILY_PEOPLE_TOPIC } from "./a0DictionaryFamilyPeople";
import { COLOURS_TOPIC } from "./a0DictionaryColours";
import { DESCRIPTIONS_TOPIC } from "./a0DictionaryDescriptions";
import { HOME_TOPIC } from "./a0DictionaryHome";
import { FOOD_TOPIC } from "./a0DictionaryFood";
import { PLACES_TOPIC } from "./a0DictionaryPlaces";
import { VERBS_TOPIC } from "./a0DictionaryVerbs";
import { PRONOUNS_TOPIC } from "./a0DictionaryPronouns";
import { QUESTIONS_TOPIC } from "./a0DictionaryQuestions";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const DICTIONARY_TOPICS: DictionaryTopic[] = [
  GREETINGS_TOPIC,
  ABOUT_ME_TOPIC,
  PHRASES_TOPIC,
  NUMBERS_TIME_TOPIC,
  FAMILY_PEOPLE_TOPIC,
  COLOURS_TOPIC,
  DESCRIPTIONS_TOPIC,
  HOME_TOPIC,
  FOOD_TOPIC,
  PLACES_TOPIC,
  VERBS_TOPIC,
  PRONOUNS_TOPIC,
  QUESTIONS_TOPIC,
].map((topic) => buildDictionaryTopic(topic));

export const DICTIONARY_TOTAL_WORDS = DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getDictionaryTopic(slug: string): DictionaryTopic | undefined {
  return DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа A0 (slug темы A0 → slug'и тем словаря). */
export const A0_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = {
  introductions: ["greetings", "about-me"],
  phrases: ["phrases"],
  "numbers-time": ["numbers-time"],
  "family-people": ["family-people"],
  "colours-descriptions": ["colours", "descriptions"],
  "everyday-words": ["home", "food"],
  "to-be": ["pronouns"],
  nouns: ["pronouns"],
  "present-simple": ["verbs", "questions"],
};

export function getDictionaryTopicsForA0Group(groupSlug: string): DictionaryTopic[] {
  return (A0_GROUP_DICTIONARY_TOPICS[groupSlug] ?? [])
    .map(getDictionaryTopic)
    .filter((topic): topic is DictionaryTopic => Boolean(topic));
}
