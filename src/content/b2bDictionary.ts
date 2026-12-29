// «Словарь B2.2»: все слова курса по темам.
// id слов — dict-b2b-<тема>-<ключ> (префикс b2b- разводит их со словарями A0–A2, B1 и B2.1 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { SOCIETY_CHANGE_TOPIC } from "./b2bDictionarySocietyChange";
import { GENERATIONS_TOPIC } from "./b2bDictionaryGenerations";
import { URBANISATION_TOPIC } from "./b2bDictionaryUrbanisation";
import { DIGITAL_LITERACY_TOPIC } from "./b2bDictionaryDigitalLiteracy";
import { VISUAL_ARTS_TOPIC } from "./b2bDictionaryVisualArts";
import { BIOETHICS_TOPIC } from "./b2bDictionaryBioethics";
import { INTERCULTURAL_ETIQUETTE_TOPIC } from "./b2bDictionaryInterculturalEtiquette";
import { LAW_JUSTICE_TOPIC } from "./b2bDictionaryLawJustice";
import { BUSINESS_ECONOMY_TOPIC } from "./b2bDictionaryBusinessEconomy";
import { POLITICS_GOVERNMENT_TOPIC } from "./b2bDictionaryPoliticsGovernment";
import { CRITICAL_THINKING_TOPIC } from "./b2bDictionaryCriticalThinking";
import { VOLUNTEERING_CHARITY_TOPIC } from "./b2bDictionaryVolunteeringCharity";
import { FASHION_STYLE_TOPIC } from "./b2bDictionaryFashionStyle";
import { PHILOSOPHY_MEANING_TOPIC } from "./b2bDictionaryPhilosophyMeaning";
import { CONSUMER_CULTURE_TOPIC } from "./b2bDictionaryConsumerCulture";
import { RELIGIONS_BELIEFS_TOPIC } from "./b2bDictionaryReligionsBeliefs";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const B2B_DICTIONARY_TOPICS: DictionaryTopic[] = [
  SOCIETY_CHANGE_TOPIC,
  GENERATIONS_TOPIC,
  URBANISATION_TOPIC,
  DIGITAL_LITERACY_TOPIC,
  VISUAL_ARTS_TOPIC,
  BIOETHICS_TOPIC,
  INTERCULTURAL_ETIQUETTE_TOPIC,
  LAW_JUSTICE_TOPIC,
  BUSINESS_ECONOMY_TOPIC,
  POLITICS_GOVERNMENT_TOPIC,
  CRITICAL_THINKING_TOPIC,
  VOLUNTEERING_CHARITY_TOPIC,
  FASHION_STYLE_TOPIC,
  PHILOSOPHY_MEANING_TOPIC,
  CONSUMER_CULTURE_TOPIC,
  RELIGIONS_BELIEFS_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "b2b-"));

export const B2B_DICTIONARY_TOTAL_WORDS = B2B_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getB2BDictionaryTopic(slug: string): DictionaryTopic | undefined {
  return B2B_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа B2.2 (slug темы B2.2 → slug'и тем словаря). */
export const B2B_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  B2B_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
