// «Словарь B2.1»: все слова курса по темам.
// id слов — dict-b2a-<тема>-<ключ> (префикс b2a- разводит их со словарями A0–A2 и B1.1/B1.2 в checklist_progress).

import { buildDictionaryTopic, type DictionaryTopic } from "./a0DictionaryShared";
import { THIRD_CONDITIONAL_TOPIC } from "./b2aDictionaryThirdConditional";
import { WISH_IF_ONLY_TOPIC } from "./b2aDictionaryWishIfOnly";
import { FUTURE_PERFECT_TOPIC } from "./b2aDictionaryFuturePerfect";
import { PASSIVE_CAUSATIVE_TOPIC } from "./b2aDictionaryPassiveCausative";
import { REPORTING_VERBS_TOPIC } from "./b2aDictionaryReportingVerbs";
import { PARTICIPLE_CLAUSES_TOPIC } from "./b2aDictionaryParticipleClauses";
import { INVERSION_EMPHASIS_TOPIC } from "./b2aDictionaryInversionEmphasis";
import { RELATIVE_ADVANCED_TOPIC } from "./b2aDictionaryRelativeAdvanced";
import { MODALS_PAST_TOPIC } from "./b2aDictionaryModalsPast";
import { GERUND_INFINITIVE_TOPIC } from "./b2aDictionaryGerundInfinitive";
import { PHRASAL_VERBS_TOPIC } from "./b2aDictionaryPhrasalVerbs";
import { WORD_FORMATION_TOPIC } from "./b2aDictionaryWordFormation";
import { COLLOCATIONS_IDIOMS_TOPIC } from "./b2aDictionaryCollocationsIdioms";
import { LINKING_WORDS_TOPIC } from "./b2aDictionaryLinkingWords";
import { FORMAL_OPINION_TOPIC } from "./b2aDictionaryFormalOpinion";
import { DEBATE_PERSUASION_TOPIC } from "./b2aDictionaryDebatePersuasion";

export type {
  DictionaryTopic,
  DictionaryTopicData,
  DictionaryWord,
  DictionaryWordData,
} from "./a0DictionaryShared";

export const B2A_DICTIONARY_TOPICS: DictionaryTopic[] = [
  THIRD_CONDITIONAL_TOPIC,
  WISH_IF_ONLY_TOPIC,
  FUTURE_PERFECT_TOPIC,
  PASSIVE_CAUSATIVE_TOPIC,
  REPORTING_VERBS_TOPIC,
  PARTICIPLE_CLAUSES_TOPIC,
  INVERSION_EMPHASIS_TOPIC,
  RELATIVE_ADVANCED_TOPIC,
  MODALS_PAST_TOPIC,
  GERUND_INFINITIVE_TOPIC,
  PHRASAL_VERBS_TOPIC,
  WORD_FORMATION_TOPIC,
  COLLOCATIONS_IDIOMS_TOPIC,
  LINKING_WORDS_TOPIC,
  FORMAL_OPINION_TOPIC,
  DEBATE_PERSUASION_TOPIC,
].map((topic) => buildDictionaryTopic(topic, "b2a-"));

export const B2A_DICTIONARY_TOTAL_WORDS = B2A_DICTIONARY_TOPICS.reduce(
  (sum, topic) => sum + topic.words.length,
  0,
);

export function getB2ADictionaryTopic(slug: string): DictionaryTopic | undefined {
  return B2A_DICTIONARY_TOPICS.find((topic) => topic.slug === slug);
}

/** Какие темы словаря дополняют тему чек-листа B2.1 (slug темы B2.1 → slug'и тем словаря). */
export const B2A_GROUP_DICTIONARY_TOPICS: Record<string, string[]> = Object.fromEntries(
  B2A_DICTIONARY_TOPICS.map((topic) => [topic.slug, [topic.slug]]),
);
