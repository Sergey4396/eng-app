import keyboardLayoutsData from "@/content/keyboards.json";

export type KeyboardLayoutId = "us" | "en";

export type KeyLabel =
  | { type: "center"; text: string; fontSize: number }
  | {
      type: "stack";
      left: number;
      top: number;
      gap: number;
      lines: { text: string; fontSize: number }[];
    };

export type KeyDef = {
  idx: number;
  left: number;
  top: number;
  width: number;
  height: number;
  asset: string;
  label: KeyLabel | null;
};

export type KeyboardLayoutData = {
  background: string;
  keys: KeyDef[];
};

/** Всего клавиш на картинке (индексы 0..64). */
export const KEY_COUNT = 65;

/** Индекс клавиши Caps Lock. */
export const CAPS_LOCK_KEY_INDEX = 28;

/**
 * Соответствие event.code (физическая клавиша, не зависит от активной раскладки ОС)
 * индексу клавиши на картинке. Для американской и английской раскладок совпадает.
 * 54 — клавиша fn: браузеры не присылают для неё событий.
 * 42 — клавиша IntlBackslash (слева от Z): есть только в английской раскладке.
 */
export const KEY_CODE_TO_INDEX: Record<string, number> = {
  Backquote: 0,
  Digit1: 1,
  Digit2: 2,
  Digit3: 3,
  Digit4: 4,
  Digit5: 5,
  Digit6: 6,
  Digit7: 7,
  Digit8: 8,
  Digit9: 9,
  Digit0: 10,
  Minus: 11,
  Equal: 12,
  Backspace: 13,
  Tab: 14,
  KeyQ: 15,
  KeyW: 16,
  KeyE: 17,
  KeyR: 18,
  KeyT: 19,
  KeyY: 20,
  KeyU: 21,
  KeyI: 22,
  KeyO: 23,
  KeyP: 24,
  BracketLeft: 25,
  BracketRight: 26,
  Enter: 27,
  NumpadEnter: 27,
  CapsLock: 28,
  KeyA: 29,
  KeyS: 30,
  KeyD: 31,
  KeyF: 32,
  KeyG: 33,
  KeyH: 34,
  KeyJ: 35,
  KeyK: 36,
  KeyL: 37,
  Semicolon: 38,
  Quote: 39,
  Backslash: 40,
  ShiftLeft: 41,
  IntlBackslash: 42,
  KeyZ: 43,
  KeyX: 44,
  KeyC: 45,
  KeyV: 46,
  KeyB: 47,
  KeyN: 48,
  KeyM: 49,
  Comma: 50,
  Period: 51,
  Slash: 52,
  ShiftRight: 53,
  ControlLeft: 55,
  AltLeft: 56,
  MetaLeft: 57,
  Space: 58,
  MetaRight: 59,
  AltRight: 60,
  ArrowLeft: 61,
  ArrowUp: 62,
  ArrowDown: 63,
  ArrowRight: 64,
};

export const KEYBOARD_LAYOUTS: { id: KeyboardLayoutId; label: string; hint: string }[] = [
  { id: "us", label: "Американская", hint: "US" },
  { id: "en", label: "Английская", hint: "UK" },
];

export const DEFAULT_KEYBOARD_LAYOUT: KeyboardLayoutId = "us";

/** Ключ в localStorage для гостей и для мгновенного выбора до ответа базы. */
export const KEYBOARD_LAYOUT_STORAGE_KEY = "eng-app:keyboard-layout";

export function isKeyboardLayoutId(value: unknown): value is KeyboardLayoutId {
  return value === "us" || value === "en";
}

export const keyboardLayouts = keyboardLayoutsData as unknown as Record<
  KeyboardLayoutId,
  KeyboardLayoutData
>;
