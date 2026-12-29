import type { Metadata } from "next";
import CourseFinalTest from "@/components/course/CourseFinalTest";
import { FINAL_TEST_LENGTH } from "@/lib/course";
import { getCourse } from "@/lib/courses";

const course = getCourse("b1a");

export const metadata: Metadata = {
  title: "Итоговый тест B1.1 — English App",
  description: `Итоговый тест уровня B1.1: ${FINAL_TEST_LENGTH} случайных вопросов из банка на ${course.finalTestBankSize} вопросов по всем темам курса, результат по темам и разбор ошибок.`,
};

export default function B1AFinalTestPage() {
  return <CourseFinalTest courseId="b1a" />;
}
