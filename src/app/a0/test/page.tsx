import type { Metadata } from "next";
import A0FinalTest from "@/components/A0FinalTest";
import { A0_FINAL_TEST_BANK_SIZE, A0_FINAL_TEST_LENGTH } from "@/lib/a0FinalTest";

export const metadata: Metadata = {
  title: "Итоговый тест A0 — Английский с нуля — English App",
  description: `Итоговый тест уровня A0: ${A0_FINAL_TEST_LENGTH} случайных вопросов из банка на ${A0_FINAL_TEST_BANK_SIZE} вопросов по всем темам курса, результат по темам и разбор ошибок.`,
};

export default function A0FinalTestPage() {
  return <A0FinalTest />;
}
