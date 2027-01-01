"use client";

import { useSyncExternalStore } from "react";

// Прогресс раздела «Английский для детей»: морковки, выбранный уровень и рекорды игр.
// Хранится в localStorage (как и результаты финального теста A0), без новых таблиц Supabase.

export type KidsBestKey = "moles" | "catchApple" | "runner";
export type KidsStoreState = {
  carrots: number;
  level: number;
  best: Record<KidsBestKey, number>;
};

const KEY_CARROTS = "eng-app:kids-carrots";
const KEY_LEVEL = "eng-app:kids-level";
const KEY_BEST = "eng-app:kids-best";

const DEFAULT_STATE: KidsStoreState = { carrots: 0, level: 0, best: { moles: 0, catchApple: 0, runner: 0 } };

let state: KidsStoreState = DEFAULT_STATE;
let loaded = false;
const listeners = new Set<() => void>();

function clampCarrots(n: number): number {
  return Math.max(0, Math.floor(Number.isFinite(n) ? n : 0));
}

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const carrots = Number(window.localStorage.getItem(KEY_CARROTS) ?? 0);
    const level = Number(window.localStorage.getItem(KEY_LEVEL) ?? 0);
    const rawBest = JSON.parse(window.localStorage.getItem(KEY_BEST) ?? "{}") as Partial<Record<KidsBestKey, number>>;
    state = {
      carrots: clampCarrots(carrots),
      level: Number.isFinite(level) && level >= 0 && level <= 6 ? Math.floor(level) : 0,
      best: {
        moles: clampCarrots(Number(rawBest.moles ?? 0)),
        catchApple: clampCarrots(Number(rawBest.catchApple ?? 0)),
        runner: clampCarrots(Number(rawBest.runner ?? 0)),
      },
    };
  } catch {
    state = DEFAULT_STATE;
  }
}

function persist(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(KEY_CARROTS, String(state.carrots));
    window.localStorage.setItem(KEY_LEVEL, String(state.level));
    window.localStorage.setItem(KEY_BEST, JSON.stringify(state.best));
  } catch {
    // приватный режим / переполнение — просто не сохраняем
  }
}

function emit(): void {
  for (const fn of Array.from(listeners)) fn();
}

function onStorage(event: StorageEvent): void {
  if (event.key && ![KEY_CARROTS, KEY_LEVEL, KEY_BEST].includes(event.key)) return;
  loaded = false;
  load();
  emit();
}

function subscribe(onChange: () => void): () => void {
  load();
  listeners.add(onChange);
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(onChange);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getSnapshot(): KidsStoreState {
  load();
  return state;
}

function getServerSnapshot(): KidsStoreState {
  return DEFAULT_STATE;
}

export function useKidsStore(): KidsStoreState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function kidsAddCarrots(amount: number): void {
  load();
  const n = Math.max(0, Math.floor(amount));
  if (n === 0) return;
  state = { ...state, carrots: clampCarrots(state.carrots + n) };
  persist();
  emit();
}

export function kidsSpendCarrots(price: number): boolean {
  load();
  if (state.carrots < price) return false;
  state = { ...state, carrots: state.carrots - price };
  persist();
  emit();
  return true;
}

/** Изменить количество морковок на delta (например, ±10) с ограничением ≥ 0. */
export function kidsAdjustCarrots(delta: number): void {
  load();
  const d = Math.trunc(Number.isFinite(delta) ? delta : 0);
  if (d === 0) return;
  state = { ...state, carrots: clampCarrots(state.carrots + d) };
  persist();
  emit();
}

export function kidsSetLevel(level: number): void {
  load();
  const next = Math.min(6, Math.max(0, Math.floor(level)));
  if (next === state.level) return;
  state = { ...state, level: next };
  persist();
  emit();
}

/** Обновляет рекорд игры; возвращает true, если результат улучшен. */
export function kidsSetBest(key: KidsBestKey, value: number): boolean {
  load();
  const v = clampCarrots(value);
  if (v <= state.best[key]) return false;
  state = { ...state, best: { ...state.best, [key]: v } };
  persist();
  emit();
  return true;
}
