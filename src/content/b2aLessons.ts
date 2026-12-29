// Уроки уровня B2.1: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест B2.1) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { THIRD_CONDITIONAL_LESSON } from "./b2aLessonsThirdConditional";
import { WISH_IF_ONLY_LESSON } from "./b2aLessonsWishIfOnly";
import { FUTURE_PERFECT_LESSON } from "./b2aLessonsFuturePerfect";
import { PASSIVE_CAUSATIVE_LESSON } from "./b2aLessonsPassiveCausative";
import { REPORTING_VERBS_LESSON } from "./b2aLessonsReportingVerbs";
import { PARTICIPLE_CLAUSES_LESSON } from "./b2aLessonsParticipleClauses";
import { INVERSION_EMPHASIS_LESSON } from "./b2aLessonsInversionEmphasis";
import { RELATIVE_ADVANCED_LESSON } from "./b2aLessonsRelativeAdvanced";
import { MODALS_PAST_LESSON } from "./b2aLessonsModalsPast";
import { GERUND_INFINITIVE_LESSON } from "./b2aLessonsGerundInfinitive";
import { PHRASAL_VERBS_LESSON } from "./b2aLessonsPhrasalVerbs";
import { WORD_FORMATION_LESSON } from "./b2aLessonsWordFormation";
import { COLLOCATIONS_IDIOMS_LESSON } from "./b2aLessonsCollocationsIdioms";
import { LINKING_WORDS_LESSON } from "./b2aLessonsLinkingWords";
import { FORMAL_OPINION_LESSON } from "./b2aLessonsFormalOpinion";
import { DEBATE_PERSUASION_LESSON } from "./b2aLessonsDebatePersuasion";

export type { CourseLesson as B2ALesson, LessonBlock } from "./courseTypes";

export const B2A_LESSONS: Record<string, CourseLesson> = {
  "third-conditional": THIRD_CONDITIONAL_LESSON,
  "wish-if-only": WISH_IF_ONLY_LESSON,
  "future-perfect": FUTURE_PERFECT_LESSON,
  "passive-causative": PASSIVE_CAUSATIVE_LESSON,
  "reporting-verbs": REPORTING_VERBS_LESSON,
  "participle-clauses": PARTICIPLE_CLAUSES_LESSON,
  "inversion-emphasis": INVERSION_EMPHASIS_LESSON,
  "relative-advanced": RELATIVE_ADVANCED_LESSON,
  "modals-past": MODALS_PAST_LESSON,
  "gerund-infinitive": GERUND_INFINITIVE_LESSON,
  "phrasal-verbs": PHRASAL_VERBS_LESSON,
  "word-formation": WORD_FORMATION_LESSON,
  "collocations-idioms": COLLOCATIONS_IDIOMS_LESSON,
  "linking-words": LINKING_WORDS_LESSON,
  "formal-opinion": FORMAL_OPINION_LESSON,
  "debate-persuasion": DEBATE_PERSUASION_LESSON,
};

export function getB2ALesson(slug: string): CourseLesson | undefined {
  return B2A_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
