import type { Metadata } from "next";
import B1Hub from "@/components/B1Hub";

export const metadata: Metadata = {
  title: "Английский B1 — English App",
  description:
    "Уровень B1 разделён на две ступени — B1.1 и B1.2: по 16 тем, уроки, словарь, мини-тесты, итоговый тест и прогресс.",
};

export default function B1Page() {
  return <B1Hub />;
}
