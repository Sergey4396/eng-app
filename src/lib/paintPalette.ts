// Палитра раскрасок: 27 цветов и узоры из исходного приложения english Paint.

import { PAINT_BACKGROUNDS, PAINT_TILES } from "@/lib/paintData";

export type PaintSolidColor = { type: "solid"; color: string; label: string };
export type PaintTileColor = { type: "tile"; name: string; url: string; label: string };

export const PAINT_SOLID_COLORS: PaintSolidColor[] = [
  { type: "solid", color: "#ff0000", label: "Красный" },
  { type: "solid", color: "#ff8000", label: "Оранжевый" },
  { type: "solid", color: "#ffff00", label: "Жёлтый" },
  { type: "solid", color: "#00ff00", label: "Зелёный" },
  { type: "solid", color: "#0000ff", label: "Синий" },
  { type: "solid", color: "#800080", label: "Фиолетовый" },
  { type: "solid", color: "#000000", label: "Чёрный" },
  { type: "solid", color: "#996633", label: "Коричневый" },
  { type: "solid", color: "#808080", label: "Серый" },
  { type: "solid", color: "#ffffff", label: "Белый" },
  { type: "solid", color: "#00ffff", label: "Голубой" },
  { type: "solid", color: "#800000", label: "Бордовый" },
  { type: "solid", color: "#000080", label: "Тёмно-синий" },
  { type: "solid", color: "#00ff00", label: "Салатовый" },
  { type: "solid", color: "#008080", label: "Бирюзовый" },
  { type: "solid", color: "#808000", label: "Оливковый" },
  { type: "solid", color: "#bc8f8f", label: "Розово-коричневый" },
  { type: "solid", color: "#ffd700", label: "Золотой" },
  { type: "solid", color: "#f08080", label: "Лососевый" },
  { type: "solid", color: "#98fb98", label: "Светло-зелёный" },
  { type: "solid", color: "#008b8b", label: "Тёмно-бирюзовый" },
  { type: "solid", color: "#4682b4", label: "Стальной синий" },
  { type: "solid", color: "#7b68ee", label: "Васильковый" },
  { type: "solid", color: "#f5f5dc", label: "Бежевый" },
  { type: "solid", color: "#708090", label: "Сланцево-серый" },
  { type: "solid", color: "#006400", label: "Тёмно-зелёный" },
  { type: "solid", color: "#dc143c", label: "Малиновый" },
];

const TILE_LABELS: Record<string, string> = {
  dog: "собака",
  cat: "кошка",
  cow: "корова",
  apple: "яблоко",
  baby: "малыш",
  ball: "мяч",
  bed: "кровать",
  berry: "ягода",
  book: "книга",
  box: "коробка",
  boy: "мальчик",
  cake: "торт",
  cap: "кепка",
  cheese: "сыр",
  clock: "часы",
  door: "дверь",
  dress: "платье",
  fish: "рыба",
  girl: "девочка",
  heart: "сердце",
  horse: "лошадь",
  house: "дом",
  key: "ключ",
  monkey: "обезьяна",
  moon: "луна",
  pig: "свинья",
  ship: "корабль",
  table: "стол",
  tree: "дерево",
  umbrella: "зонт",
  wall: "стена",
  window: "окно",
};

export const PAINT_TILE_COLORS: PaintTileColor[] = PAINT_TILES.map((t) => ({
  type: "tile",
  name: t.name,
  url: t.url,
  label: TILE_LABELS[t.name] ?? t.name,
}));

export const PAINT_BG_OPTIONS: Array<{ url: string; label: string }> = [
  { url: "", label: "Белый фон" },
  ...PAINT_BACKGROUNDS.map((url, i) => ({ url, label: `Фон ${i + 1}` })),
];
