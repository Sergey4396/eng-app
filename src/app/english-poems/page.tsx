import type { Metadata } from "next";
import EnglishPoemsHub from "@/components/EnglishPoemsHub";

export const metadata: Metadata = {
  title: "English Poems — Стихи на английском — English App",
  description:
    "25 коротких английских стихов с картинками, озвучкой и интерактивными сценами: живые герои, рисование цветными чернилами и спиннер.",
};

export default function EnglishPoemsPage() {
  return <EnglishPoemsHub />;
}
