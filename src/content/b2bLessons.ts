// Уроки уровня B2.2: по одному полному уроку на каждую из 16 тем чек-листа.
// Каждый раздел урока привязан к пункту чек-листа (section.itemId) и содержит теорию,
// мини-тест (вопросы из него попадают в итоговый тест B2.2) и практические задания.

import type { CourseLesson } from "./courseTypes";
import { SOCIETY_CHANGE_LESSON } from "./b2bLessonsSocietyChange";
import { GENERATIONS_LESSON } from "./b2bLessonsGenerations";
import { URBANISATION_LESSON } from "./b2bLessonsUrbanisation";
import { DIGITAL_LITERACY_LESSON } from "./b2bLessonsDigitalLiteracy";
import { VISUAL_ARTS_LESSON } from "./b2bLessonsVisualArts";
import { BIOETHICS_LESSON } from "./b2bLessonsBioethics";
import { INTERCULTURAL_ETIQUETTE_LESSON } from "./b2bLessonsInterculturalEtiquette";
import { LAW_JUSTICE_LESSON } from "./b2bLessonsLawJustice";
import { BUSINESS_ECONOMY_LESSON } from "./b2bLessonsBusinessEconomy";
import { POLITICS_GOVERNMENT_LESSON } from "./b2bLessonsPoliticsGovernment";
import { CRITICAL_THINKING_LESSON } from "./b2bLessonsCriticalThinking";
import { VOLUNTEERING_CHARITY_LESSON } from "./b2bLessonsVolunteeringCharity";
import { FASHION_STYLE_LESSON } from "./b2bLessonsFashionStyle";
import { PHILOSOPHY_MEANING_LESSON } from "./b2bLessonsPhilosophyMeaning";
import { CONSUMER_CULTURE_LESSON } from "./b2bLessonsConsumerCulture";
import { RELIGIONS_BELIEFS_LESSON } from "./b2bLessonsReligionsBeliefs";

export type { CourseLesson as B2BLesson, LessonBlock } from "./courseTypes";

export const B2B_LESSONS: Record<string, CourseLesson> = {
  "society-change": SOCIETY_CHANGE_LESSON,
  "generations": GENERATIONS_LESSON,
  "urbanisation": URBANISATION_LESSON,
  "digital-literacy": DIGITAL_LITERACY_LESSON,
  "visual-arts": VISUAL_ARTS_LESSON,
  "bioethics": BIOETHICS_LESSON,
  "intercultural-etiquette": INTERCULTURAL_ETIQUETTE_LESSON,
  "law-justice": LAW_JUSTICE_LESSON,
  "business-economy": BUSINESS_ECONOMY_LESSON,
  "politics-government": POLITICS_GOVERNMENT_LESSON,
  "critical-thinking": CRITICAL_THINKING_LESSON,
  "volunteering-charity": VOLUNTEERING_CHARITY_LESSON,
  "fashion-style": FASHION_STYLE_LESSON,
  "philosophy-meaning": PHILOSOPHY_MEANING_LESSON,
  "consumer-culture": CONSUMER_CULTURE_LESSON,
  "religions-beliefs": RELIGIONS_BELIEFS_LESSON,
};

export function getB2BLesson(slug: string): CourseLesson | undefined {
  return B2B_LESSONS[slug];
}

/** Всего заданий в уроке (для прогресса). */
export function countLessonTasks(lesson: CourseLesson): number {
  return lesson.sections.reduce((sum, section) => sum + section.tasks.length, 0);
}
