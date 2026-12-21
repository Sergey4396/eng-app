import type { Metadata } from "next";
import PaintHub from "@/components/paint/PaintHub";

export const metadata: Metadata = {
  title: "Раскраски — English App",
  description:
    "34 раскраски по английским словам: животные, техника, прилагательные и глаголы. Выбирайте цвет или узорную краску и раскрашивайте картинки мышкой или пальцем.",
};

export default function PaintPage() {
  return <PaintHub />;
}
