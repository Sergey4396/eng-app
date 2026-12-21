"use client";

import { useSyncExternalStore } from "react";

// Прогресс раскрасок: какие картины раскрашены, штрихи кисти и фон.
// Хранится в localStorage (как морковки и рекорды в разделе «Английский для детей»).

export type PaintStyle = { t: "solid"; c: string } | { t: "tile"; n: string };
/** Один штрих кисти: область (слой), краска, ширина кисти и точки пути (нормированные 0..1: x0, y0, x1, y1, ...). */
export type PaintStroke = { r: number; style: PaintStyle; w: number; pts: number[] };
export type PaintWork = { strokes: PaintStroke[]; bg: string };
export type PaintProgressState = {
  completed: Record<string, boolean>;
  works: Record<string, PaintWork>;
};

const STORAGE_KEY = "eng-app:paint-progress-v2";
const EMPTY: PaintProgressState = { completed: {}, works: {} };

let state: PaintProgressState = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function sanitizeWorks(raw: unknown): Record<string, PaintWork> {
  const out: Record<string, PaintWork> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
    if (!value || typeof value !== "object") continue;
    const v = value as { strokes?: unknown; bg?: unknown };
    if (!Array.isArray(v.strokes)) continue;
    const strokes = v.strokes.filter(
      (s): s is PaintStroke =>
        Boolean(s) &&
        typeof s === "object" &&
        Number.isInteger((s as PaintStroke).r) &&
        (s as PaintStroke).r > 0 &&
        Array.isArray((s as PaintStroke).pts) &&
        (s as PaintStroke).pts.length >= 2 &&
        typeof (s as PaintStroke).w === "number" &&
        Boolean((s as PaintStroke).style),
    );
    if (strokes.length === 0 && !v.bg) continue;
    out[id] = { strokes, bg: typeof v.bg === "string" ? v.bg : "" };
  }
  return out;
}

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
      works: sanitizeWorks(parsed.works),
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

function updateWork(paintingId: string, fn: (work: PaintWork) => PaintWork): void {
  load();
  const current = state.works[paintingId] ?? { strokes: [], bg: "" };
  const next = fn(current);
  state = { ...state, works: { ...state.works, [paintingId]: next } };
  persist();
  emit();
}

export function paintAddStroke(paintingId: string, stroke: PaintStroke): void {
  updateWork(paintingId, (work) => ({ ...work, strokes: [...work.strokes, stroke] }));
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
