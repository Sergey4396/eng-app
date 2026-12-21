import type { Metadata } from "next";
import KidsGames from "@/components/kids/KidsGames";

export const metadata: Metadata = {
  title: "Игры за морковки — Английский для детей — English App",
  description:
    "Игры для детей за морковки: летающие картинки со словами, падение букв, спиннеры, кроты, ёжик ловит яблоки, рисование и пианино.",
};

export default function KidsGamesPage() {
  return <KidsGames />;
}
