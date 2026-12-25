import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { A2_GROUPS, A2_TOTAL_ITEMS } from "@/content/a2";

export const metadata: Metadata = {
  title: "Английский A2 — English App",
  description: `Курс английского уровня A2: ${A2_GROUPS.length} тем и ${A2_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function A2Page() {
  return <CourseHub courseId="a2" />;
}
