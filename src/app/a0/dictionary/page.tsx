import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { DICTIONARY_TOTAL_WORDS, DICTIONARY_TOPICS } from "@/content/a0Dictionary";
import { getCourse } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Словарь A0 — Английский с нуля — English App",
  description: `Словарь уровня A0: ${DICTIONARY_TOTAL_WORDS} слов и фраз по ${DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function A0DictionaryPage() {
  return <CourseDictionaryView course={getCourse("a0")} />;
}
