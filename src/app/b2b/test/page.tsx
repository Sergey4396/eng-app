import type { Metadata } from "next";
import CourseFinalTest from "@/components/course/CourseFinalTest";
import { FINAL_TEST_LENGTH } from "@/lib/course";
import { getCourse } from "@/lib/courses";

const course = getCourse("b2b");

export const metadata: Metadata = {
  title: "Итоговый тест B2.2 — English App",
  description: `Итоговый тест уровня B2.2: ${FINAL_TEST_LENGTH} случайных вопросов из банка на ${course.finalTestBankSize} вопросов по всем темам курса, результат по темам и разбор ошибок.`,
};

export default function B2BFinalTestPage() {
  return <CourseFinalTest courseId="b2b" />;
}
