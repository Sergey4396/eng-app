import type { Metadata } from "next";
import KidsDictionary from "@/components/kids/KidsDictionary";

export const metadata: Metadata = {
  title: "Словарь с картинками — Английский для детей — English App",
  description:
    "Детский английский словарь с картинками, переводом и озвучкой: 5 уровней — первые слова, животные, одежда, еда, числа, глаголы и прилагательные.",
};

export default function KidsDictionaryPage() {
  return <KidsDictionary />;
}
