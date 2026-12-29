import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { B2A_DICTIONARY_TOTAL_WORDS, B2A_DICTIONARY_TOPICS } from "@/content/b2aDictionary";

export const metadata: Metadata = {
  title: "Словарь B2.1 — English App",
  description: `Словарь уровня B2.1: ${B2A_DICTIONARY_TOTAL_WORDS} слов и фраз по ${B2A_DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function B2ADictionaryPage() {
  return <CourseDictionaryView courseId="b2a" />;
}
