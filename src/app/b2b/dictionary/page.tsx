import type { Metadata } from "next";
import CourseDictionaryView from "@/components/course/CourseDictionaryView";
import { B2B_DICTIONARY_TOTAL_WORDS, B2B_DICTIONARY_TOPICS } from "@/content/b2bDictionary";

export const metadata: Metadata = {
  title: "Словарь B2.2 — English App",
  description: `Словарь уровня B2.2: ${B2B_DICTIONARY_TOTAL_WORDS} слов и фраз по ${B2B_DICTIONARY_TOPICS.length} темам — перевод, британская транскрипция, примеры с переводом, озвучка и отметки «знаю твёрдо / знаю, но не твёрдо / не знаю».`,
};

export default function B2BDictionaryPage() {
  return <CourseDictionaryView courseId="b2b" />;
}
