import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { getCourse } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Английский с нуля (A0) — English App",
  description:
    "Чек-лист знаний уровня A0: алфавит, правила чтения, звуки, первые слова и фразы, базовая грамматика — по темам с отметками прогресса.",
};

export default function A0Page() {
  return <CourseHub course={getCourse("a0")} />;
}
