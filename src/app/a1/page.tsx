import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { A1_GROUPS, A1_TOTAL_ITEMS } from "@/content/a1";
import { getCourse } from "@/lib/courses";

export const metadata: Metadata = {
  title: "Английский A1 — English App",
  description: `Курс английского уровня A1: ${A1_GROUPS.length} тем и ${A1_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function A1Page() {
  return <CourseHub course={getCourse("a1")} />;
}
