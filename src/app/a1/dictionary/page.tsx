import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { A1_DICTIONARY_TOTAL_WORDS, A1_DICTIONARY_TOPICS } from "@/content/a1Dictionary";
import { getCourse } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Словарь A1 — English App",
  description: `Словарь уровня A1: ${A1_DICTIONARY_TOTAL_WORDS} слов и фраз по ${A1_DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function A1DictionaryPage() {
  return <CourseDictionaryView course={getCourse("a1")} />;
}
