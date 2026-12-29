import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { B1B_GROUPS, B1B_TOTAL_ITEMS } from "@/content/b1b";

export const metadata: Metadata = {
  title: "Английский B1.2 — English App",
  description: `Курс английского уровня B1.2: ${B1B_GROUPS.length} тем и ${B1B_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function B1BPage() {
  return <CourseHub courseId="b1b" />;
}
