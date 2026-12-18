import type { Metadata } from "next";
import LevelTest from "@/components/LevelTest";

export const metadata: Metadata = {
  title: "Тест на уровень английского — English App",
  description:
    "Адаптивный тест на уровень английского языка: 20 вопросов, результат в диапазонах A0–A2, B1–B2 и C1–C2.",
};

export default function LevelTestPage() {
  return <LevelTest />;
}
