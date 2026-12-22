import type { Metadata } from "next";
import CourseFinalTest from "@/components/course/CourseFinalTest";
import { FINAL_TEST_LENGTH } from "@/lib/course";
import { getCourse } from "@/lib/courses";

const course = getCourse("a1");

export const metadata: Metadata = {
  title: "Итоговый тест A1 — English App",
  description: `Итоговый тест уровня A1: ${FINAL_TEST_LENGTH} случайных вопросов из банка на ${course.finalTestBankSize} вопросов по всем темам курса, результат по темам и разбор ошибок.`,
};

export default function A1FinalTestPage() {
  return <CourseFinalTest course={course} />;
}
