import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { B1B_DICTIONARY_TOTAL_WORDS, B1B_DICTIONARY_TOPICS } from "@/content/b1bDictionary";

export const metadata: Metadata = {
  title: "Словарь B1.2 — English App",
  description: `Словарь уровня B1.2: ${B1B_DICTIONARY_TOTAL_WORDS} слов и фраз по ${B1B_DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function B1BDictionaryPage() {
  return <CourseDictionaryView courseId="b1b" />;
}
