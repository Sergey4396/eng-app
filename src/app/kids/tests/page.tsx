import type { Metadata } from "next";
import KidsTests from "@/components/kids/KidsTests";

export const metadata: Metadata = {
  title: "Тесты — Английский для детей — English App",
  description:
    "Тесты по английским словам с картинками: выбери подходящую картинку к слову и зарабатывай морковки. 41 тест по уровням и бонусный тест с двойной наградой.",
};

export default function KidsTestsPage() {
  return <KidsTests />;
}
