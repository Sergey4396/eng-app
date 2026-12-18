import type { Metadata } from "next";
import PoemsHub from "@/components/PoemsHub";

export const metadata: Metadata = {
  title: "Стихи ABC — English App",
  description:
    "26 коротких английских стихов на каждую букву алфавита: картинки, звуки, анимации и интерактивные сцены.",
};

export default function PoemsPage() {
  return <PoemsHub />;
}
