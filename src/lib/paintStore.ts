"use client";

import { useSyncExternalStore } from "react";

// Прогресс раскрасок: какие картины раскрашены, текущие цвета областей и фон.
// Хранится в localStorage (как морковки и рекорды в разделе «Английский для детей»).

export type PaintStyle = { t: "solid"; c: string } | { t: "tile"; n: string };
export type PaintWork = { fills: Record<string, PaintStyle>; bg: string };
export type PaintProgressState = {
  completed: Record<string, boolean>;
  works: Record<string, PaintWork>;
};

const STORAGE_KEY = "eng-app:paint-progress";
const EMPTY: PaintProgressState = { completed: {}, works: {} };

let state: PaintProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load(): void {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      state = { completed: {}, works: {} };
      return;
    }
    const parsed = JSON.parse(raw) as Partial<PaintProgressState>;
    state = {
      completed: parsed.completed && typeof parsed.completed === "object" ? parsed.completed : {},
      works: parsed.works && typeof parsed.works === "object" ? parsed.works : {},
    };
  } catch {
    state = { completed: {}, works: {} };
  }
}

function persist(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // приватный режим / переполнение — не сохраняем
  }
}

function emit(): void {
  for (const fn of Array.from(listeners)) fn();
}

function onStorage(event: StorageEvent): void {
  if (event.key && event.key !== STORAGE_KEY) return;
  loaded = false;
  load();
  emit();
}

function subscribe(onChange: () => void): () => void {
  load();
  listeners.add(onChange);
  if (typeof window !== "undefined") window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    if (typeof window !== "undefined") window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot(): PaintProgressState {
  load();
  return state;
}

function getServerSnapshot(): PaintProgressState {
  return EMPTY;
}

export function usePaintProgress(): PaintProgressState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function samePaintStyle(a: PaintStyle | undefined, b: PaintStyle | undefined): boolean {
  if (!a || !b) return false;
  return a.t === b.t && (a.t === "solid" ? a.c === (b as { c: string }).c : a.n === (b as { n: string }).n);
}

function updateWork(paintingId: string, fn: (work: PaintWork) => PaintWork): void {
  load();
  const current = state.works[paintingId] ?? { fills: {}, bg: "" };
  const next = fn(current);
  state = { ...state, works: { ...state.works, [paintingId]: next } };
  persist();
  emit();
}

export function paintSetFill(paintingId: string, layerIndex: number, style: PaintStyle): void {
  updateWork(paintingId, (work) => ({ ...work, fills: { ...work.fills, [String(layerIndex)]: style } }));
}

export function paintSetBg(paintingId: string, bg: string): void {
  updateWork(paintingId, (work) => ({ ...work, bg }));
}

export function paintClearWork(paintingId: string): void {
  load();
  const works = { ...state.works };
  delete works[paintingId];
  state = { ...state, works };
  persist();
  emit();
}

export function paintMarkCompleted(paintingId: string): void {
  load();
  if (state.completed[paintingId]) return;
  state = { ...state, completed: { ...state.completed, [paintingId]: true } };
  persist();
  emit();
}
