import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { B2A_GROUPS, B2A_TOTAL_ITEMS } from "@/content/b2a";

export const metadata: Metadata = {
  title: "Английский B2.1 — English App",
  description: `Курс английского уровня B2.1: ${B2A_GROUPS.length} тем и ${B2A_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function B2APage() {
  return <CourseHub courseId="b2a" />;
}
