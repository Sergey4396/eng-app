import type { Metadata } from "next";
import B2Hub from "@/components/B2Hub";

export const metadata: Metadata = {
  title: "Английский B2 — English App",
  description:
    "Уровень B2 разделён на две ступени — B2.1 и B2.2: по 16 тем, уроки, словарь, мини-тесты, итоговый тест и прогресс.",
};

export default function B2Page() {
  return <B2Hub />;
}
