"use client";

import { useSyncExternalStore } from "react";

// Устройства с «настоящим» курсором (мышь/трекпад) и физической клавиатурой — ПК и ноутбуки.
// Телефоны и планшеты не подходят: там тач-ввод.
const DESKTOP_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";

function subscribe(onStoreChange: () => void): () => void {
  const mediaQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
  mediaQuery.addEventListener("change", onStoreChange);
  return () => mediaQuery.removeEventListener("change", onStoreChange);
}

function getSnapshot(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

// При статической генерации и на сервере считаем, что это не ПК:
// после гидратации значение уточняется на клиенте.
function getServerSnapshot(): boolean {
  return false;
}

/**
 * true на компьютере/ноутбуке, false на телефоне и планшете.
 * Используется для функций, доступных только на ПК (например, клавиатурный тренажёр).
 */
export function useIsDesktop(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
