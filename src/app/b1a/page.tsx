import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { B1A_GROUPS, B1A_TOTAL_ITEMS } from "@/content/b1a";

export const metadata: Metadata = {
  title: "Английский B1.1 — English App",
  description: `Курс английского уровня B1.1: ${B1A_GROUPS.length} тем и ${B1A_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function B1APage() {
  return <CourseHub courseId="b1a" />;
}
