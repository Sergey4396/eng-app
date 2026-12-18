import type { Metadata } from "next";
import KeyboardTrainer from "@/components/KeyboardTrainer";

export const metadata: Metadata = {
  title: "Клавиатурный тренажёр — English App",
  description:
    "Клавиатурный тренажёр: нажимайте клавиши и смотрите, как они подсвечиваются на американской или английской раскладке.",
};

export default function TrainerPage() {
  return <KeyboardTrainer />;
}
