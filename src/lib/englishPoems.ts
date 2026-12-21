// Реестр портретных сцен «English Poems» (порт iOS-приложения english Poems).

import { EN_POEM_HUB_ICONS } from "@/lib/englishPoemsAssets";
import type { EnPoemSceneDef } from "@/lib/englishPoemsRuntime";
import { EN_POEM_SCENES_1 } from "@/lib/englishPoems/scenes1";
import { EN_POEM_SCENES_2 } from "@/lib/englishPoems/scenes2";
import { EN_POEM_SCENES_3 } from "@/lib/englishPoems/scenes3";

export type EnPoemHubItem = {
  id: string;
  kind: "scene" | "special";
  titleEn: string;
  titleRu: string;
  icon: string;
};

const SCENES: EnPoemSceneDef[] = [
  ...EN_POEM_SCENES_1,
  ...EN_POEM_SCENES_2,
  ...EN_POEM_SCENES_3,
];

export const EN_POEM_SCENES_BY_ID: Record<string, EnPoemSceneDef> = Object.fromEntries(
  SCENES.map((scene) => [scene.id, scene]),
);

const hubs: Array<{ id: string; kind: "scene" | "special"; titleEn: string; titleRu: string }> = [
  { id: "apple", kind: "scene", titleEn: "Apple", titleRu: "Яблоко" },
  { id: "ball", kind: "scene", titleEn: "Ball", titleRu: "Мяч и ворота" },
  { id: "bed", kind: "scene", titleEn: "Bed", titleRu: "Кроватка" },
  { id: "clock", kind: "scene", titleEn: "Clock", titleRu: "Часы" },
  { id: "door", kind: "scene", titleEn: "Door", titleRu: "Дверь" },
  { id: "cheese", kind: "scene", titleEn: "Cheese", titleRu: "Сыр" },
  { id: "cat", kind: "scene", titleEn: "Cat", titleRu: "Котик" },
  { id: "book", kind: "scene", titleEn: "Book", titleRu: "Книга" },
  { id: "mouse", kind: "scene", titleEn: "Mouse", titleRu: "Мышка" },
  { id: "pen", kind: "special", titleEn: "Pen", titleRu: "Рисование" },
  { id: "elephant", kind: "scene", titleEn: "Elephant", titleRu: "Слон" },
  { id: "dog", kind: "scene", titleEn: "Dog", titleRu: "Собачка" },
  { id: "boy", kind: "scene", titleEn: "Boy", titleRu: "Мальчик" },
  { id: "girl", kind: "scene", titleEn: "Girl", titleRu: "Девочка" },
  { id: "berry", kind: "scene", titleEn: "Berry", titleRu: "Ягоды" },
  { id: "moon", kind: "scene", titleEn: "Moon", titleRu: "Луна" },
  { id: "window", kind: "scene", titleEn: "Window", titleRu: "Окошко" },
  { id: "cow", kind: "scene", titleEn: "Cow", titleRu: "Корова" },
  { id: "flowers", kind: "scene", titleEn: "Flowers", titleRu: "Цветы" },
  { id: "star", kind: "scene", titleEn: "Star", titleRu: "Звёзды" },
  { id: "seasons", kind: "scene", titleEn: "Seasons", titleRu: "Времена года" },
  { id: "car", kind: "scene", titleEn: "Car", titleRu: "Машина" },
  { id: "cake", kind: "scene", titleEn: "Cake", titleRu: "Тортик" },
  { id: "wall", kind: "scene", titleEn: "Wall", titleRu: "Стена" },
  { id: "ship", kind: "scene", titleEn: "Ship", titleRu: "Кораблик" },
  { id: "spinner", kind: "special", titleEn: "Spinner", titleRu: "Спиннер" },
  { id: "info", kind: "special", titleEn: "Info", titleRu: "О приложении" },
];

export const EN_POEM_HUB_ITEMS: EnPoemHubItem[] = hubs.map((item) => ({
  ...item,
  icon: EN_POEM_HUB_ICONS[item.id],
}));

export const EN_POEM_SCENE_ORDER: string[] = hubs
  .filter((item) => item.kind === "scene")
  .map((item) => item.id);

export function resolveEnPoemHash(hash: string): string | null {
  const id = hash.replace(/^#/, "").toLowerCase();
  if (hubs.some((item) => item.id === id)) {
    return id;
  }
  return null;
}

/** Иконка кнопки «Назад»/«Вперёд» из старого порта ABC Poems. */
export const EN_POEM_NAV_PREV = "/poems/img/poem-btn-prev.png";
export const EN_POEM_NAV_NEXT = "/poems/img/poem-btn-next.png";
