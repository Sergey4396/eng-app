import type { Metadata } from "next";
import KidsHub from "@/components/kids/KidsHub";

export const metadata: Metadata = {
  title: "Английский для детей — English App",
  description:
    "Детский английский: словарь с картинками и озвучкой, тесты, за которые дают морковки, и игры, которые можно играть за морковки.",
};

export default function KidsPage() {
  return <KidsHub />;
}
