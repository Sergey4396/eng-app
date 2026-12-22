import type { Metadata } from "next";
import CourseFinalTest from "@/components/course/CourseFinalTest";
import { FINAL_TEST_LENGTH } from "@/lib/course";
import { getCourse } from "@/lib/courses";

const course = getCourse("a0");

export const metadata: Metadata = {
  title: "Итоговый тест A0 — Английский с нуля — English App",
  description: `Итоговый тест уровня A0: ${FINAL_TEST_LENGTH} случайных вопросов из банка на ${course.finalTestBankSize} вопросов по всем темам курса, результат по темам и разбор ошибок.`,
};

export default function A0FinalTestPage() {
  return <CourseFinalTest course={course} />;
}
