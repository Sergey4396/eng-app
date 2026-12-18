"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_KEYBOARD_LAYOUT,
  KEYBOARD_LAYOUT_STORAGE_KEY,
  isKeyboardLayoutId,
  type KeyboardLayoutId,
} from "@/lib/keyboard";

const LAYOUT_CHANGE_EVENT = "eng-app:keyboard-layout-change";

/** Раскладка из localStorage или null, если пользователь ещё ничего не выбирал. */
export function readStoredKeyboardLayout(): KeyboardLayoutId | null {
  try {
    const value = window.localStorage.getItem(KEYBOARD_LAYOUT_STORAGE_KEY);
    return isKeyboardLayoutId(value) ? value : null;
  } catch {
    return null;
  }
}

/** Сохраняет раскладку в localStorage и оповещает подписчиков (в этой же вкладке). */
export function storeKeyboardLayout(layout: KeyboardLayoutId): void {
  try {
    window.localStorage.setItem(KEYBOARD_LAYOUT_STORAGE_KEY, layout);
  } catch {
    // localStorage может быть недоступен (приватный режим и т.п.) — не страшно.
  }
  window.dispatchEvent(new Event(LAYOUT_CHANGE_EVENT));
}

function subscribe(onStoreChange: () => void): () => void {
  window.addEventListener(LAYOUT_CHANGE_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(LAYOUT_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function getSnapshot(): KeyboardLayoutId {
  return readStoredKeyboardLayout() ?? DEFAULT_KEYBOARD_LAYOUT;
}

// При статической генерации и на сервере — значение по умолчанию,
// после гидратации подставляется сохранённое в браузере.
function getServerSnapshot(): KeyboardLayoutId {
  return DEFAULT_KEYBOARD_LAYOUT;
}

/** Раскладка, сохранённая в браузере (localStorage). */
export function useStoredKeyboardLayout(): KeyboardLayoutId {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
