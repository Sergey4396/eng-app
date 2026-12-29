import type { Metadata } from "next";
import CourseHub from "@/components/course/CourseHub";
import { B2B_GROUPS, B2B_TOTAL_ITEMS } from "@/content/b2b";

export const metadata: Metadata = {
  title: "Английский B2.2 — English App",
  description: `Курс английского уровня B2.2: ${B2B_GROUPS.length} тем и ${B2B_TOTAL_ITEMS} пунктов чек-листа — уроки, словарь, мини-тесты, итоговый тест и прогресс.`,
};

export default function B2BPage() {
  return <CourseHub courseId="b2b" />;
}
