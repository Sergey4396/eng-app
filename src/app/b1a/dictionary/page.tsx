import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { B1A_DICTIONARY_TOTAL_WORDS, B1A_DICTIONARY_TOPICS } from "@/content/b1aDictionary";

export const metadata: Metadata = {
  title: "Словарь B1.1 — English App",
  description: `Словарь уровня B1.1: ${B1A_DICTIONARY_TOTAL_WORDS} слов и фраз по ${B1A_DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function B1ADictionaryPage() {
  return <CourseDictionaryView courseId="b1a" />;
}
