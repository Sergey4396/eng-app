"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";
import Keyboard from "@/components/Keyboard";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import {
  readStoredKeyboardLayout,
  storeKeyboardLayout,
  useStoredKeyboardLayout,
} from "@/hooks/useStoredKeyboardLayout";
import {
  CAPS_LOCK_KEY_INDEX,
  KEY_CODE_TO_INDEX,
  KEY_COUNT,
  KEYBOARD_LAYOUTS,
  isKeyboardLayoutId,
  type KeyboardLayoutId,
} from "@/lib/keyboard";
import { supabase } from "@/lib/supabase";

const MAX_TEXT_LENGTH = 400;

const ALL_RELEASED: boolean[] = Array.from({ length: KEY_COUNT }, () => false);

// Окно, после которого подсветка Caps Lock гаснет сама:
// на macOS keyup для Caps Lock может не приходить.
const CAPS_LOCK_FLASH_MS = 200;

const backLinkClass =
  "inline-flex items-center gap-2 text-sm text-white/60 transition-colors hover:text-white";

export default function KeyboardTrainer() {
  const isDesktop = useIsDesktop();
  const { user } = useAuth();
  const storedLayout = useStoredKeyboardLayout();
  const [remoteLayout, setRemoteLayout] = useState<KeyboardLayoutId | null>(null);
  const [text, setText] = useState("");
  const [pressed, setPressed] = useState<boolean[]>(ALL_RELEASED);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const capsLockTimerRef = useRef<number | null>(null);
  const layoutTouchedRef = useRef(false);

  // Итоговая раскладка: для вошедшего пользователя — из профиля (когда загрузится),
  // до ответа базы и для гостя — сохранённая в браузере.
  const layout: KeyboardLayoutId = remoteLayout ?? storedLayout;

  // Автофокус в поле ввода — только на ПК, чтобы на телефоне не выскакивала экранная клавиатура.
  useEffect(() => {
    if (isDesktop) {
      textareaRef.current?.focus({ preventScroll: true });
    }
  }, [isDesktop]);

  // Загрузка раскладки из профиля пользователя (и перенос гостевого выбора в профиль).
  useEffect(() => {
    if (!user || !supabase) {
      return;
    }

    layoutTouchedRef.current = false;
    let cancelled = false;
    const client = supabase;
    const userId = user.id;

    async function loadRemoteLayout() {
      const { data, error } = await client
        .from("profiles")
        .select("keyboard_layout")
        .eq("user_id", userId)
        .maybeSingle();

      if (cancelled || layoutTouchedRef.current) {
        return;
      }
      if (error) {
        console.error("Не удалось загрузить раскладку клавиатуры:", error.message);
        return;
      }

      const remote = data?.keyboard_layout;
      if (isKeyboardLayoutId(remote)) {
        setRemoteLayout(remote);
        storeKeyboardLayout(remote);
        return;
      }

      // В профиле выбор ещё не сохранён — переносим туда локальный выбор,
      // если пользователь уже что-то выбирал в этом браузере.
      const local = readStoredKeyboardLayout();
      if (!local) {
        return;
      }
      const { error: saveError } = await client
        .from("profiles")
        .upsert({ user_id: userId, keyboard_layout: local }, { onConflict: "user_id" });
      if (saveError) {
        console.error("Не удалось сохранить раскладку клавиатуры:", saveError.message);
      }
    }

    void loadRemoteLayout();

    return () => {
      cancelled = true;
    };
  }, [user]);

  function handleSelectLayout(next: KeyboardLayoutId) {
    if (next === layout) {
      return;
    }
    layoutTouchedRef.current = true;
    storeKeyboardLayout(next);

    if (!user || !supabase) {
      return;
    }

    setRemoteLayout(next);
    const client = supabase;
    const userId = user.id;
    void client
      .from("profiles")
      .upsert({ user_id: userId, keyboard_layout: next }, { onConflict: "user_id" })
      .then(({ error }) => {
        if (error) {
          console.error("Не удалось сохранить раскладку клавиатуры:", error.message);
        }
      });
  }

  useEffect(() => {
    function releaseKey(index: number) {
      setPressed((prev) => (prev[index] ? prev.map((value, i) => (i === index ? false : value)) : prev));
    }

    function handleKeyDown(event: KeyboardEvent) {
      const index = KEY_CODE_TO_INDEX[event.code];
      if (index === undefined) {
        return;
      }

      const textarea = textareaRef.current;
      if (textarea && event.target !== textarea) {
        // Фокус ушёл с поля (например, после клика по фону) — возвращаем его.
        // Для клавиш, которые скроллят страницу, гасим действие по умолчанию.
        if (
          event.code === "Space" ||
          event.code === "Enter" ||
          event.code.startsWith("Arrow")
        ) {
          event.preventDefault();
        }
        textarea.focus({ preventScroll: true });
      }

      setPressed((prev) =>
        prev[index] ? prev : prev.map((value, i) => (i === index ? true : value)),
      );

      if (event.code === "CapsLock") {
        if (capsLockTimerRef.current !== null) {
          window.clearTimeout(capsLockTimerRef.current);
        }
        capsLockTimerRef.current = window.setTimeout(() => {
          capsLockTimerRef.current = null;
          releaseKey(CAPS_LOCK_KEY_INDEX);
        }, CAPS_LOCK_FLASH_MS);
      }
    }

    function handleKeyUp(event: KeyboardEvent) {
      const index = KEY_CODE_TO_INDEX[event.code];
      if (index === undefined) {
        return;
      }

      if (event.code === "CapsLock" && capsLockTimerRef.current !== null) {
        window.clearTimeout(capsLockTimerRef.current);
        capsLockTimerRef.current = null;
      }

      releaseKey(index);
    }

    function handleBlur() {
      setPressed(ALL_RELEASED);
    }

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", handleBlur);
      if (capsLockTimerRef.current !== null) {
        window.clearTimeout(capsLockTimerRef.current);
        capsLockTimerRef.current = null;
      }
    };
  }, []);

  // Клик по фону не должен уводить фокус из поля ввода.
  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    const target = event.target as HTMLElement;
    if (target.closest("textarea, button, a")) {
      return;
    }
    event.preventDefault();
    textareaRef.current?.focus({ preventScroll: true });
  }

  function handleClear() {
    setText("");
    textareaRef.current?.focus({ preventScroll: true });
  }

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#08080a] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-240px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-indigo-500/20 blur-[130px]"
      />

      {/* Версия для ПК и ноутбуков */}
      <div
        className="relative z-10 mx-auto hidden w-full max-w-6xl flex-1 flex-col px-6 py-6 [@media(hover:hover)_and_(pointer:fine)]:flex"
        onPointerDown={handlePointerDown}
      >
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link href="/" className={backLinkClass}>
            <span aria-hidden="true">←</span> На главную
          </Link>

          <div
            className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1"
            role="group"
            aria-label="Раскладка клавиатуры"
          >
            {KEYBOARD_LAYOUTS.map((item) => {
              const active = layout === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  // Не забираем фокус у поля ввода при клике мышью.
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => handleSelectLayout(item.id)}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm transition-colors ${
                    active
                      ? "bg-white font-medium text-neutral-900"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {item.label}
                  <span className="text-[11px] font-medium tracking-wide opacity-50">
                    {item.hint}
                  </span>
                </button>
              );
            })}
          </div>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center gap-6 py-8">
          <h1 className="text-center text-2xl font-semibold tracking-tight sm:text-3xl">
            Клавиатурный тренажёр
          </h1>

          <div className="w-full max-w-4xl">
            <div className="mb-2 flex items-center justify-between px-1 text-xs uppercase tracking-wider text-white/35">
              <span>Поле ввода</span>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={handleClear}
                className="rounded-md px-2 py-1 text-[11px] normal-case tracking-normal text-white/50 transition-colors hover:bg-white/5 hover:text-white disabled:opacity-30"
                disabled={text.length === 0}
              >
                Очистить
              </button>
            </div>
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={2}
              maxLength={MAX_TEXT_LENGTH}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              aria-label="Поле ввода"
              placeholder="Начните печатать — нажатые буквы появятся здесь…"
              className="block w-full resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 font-mono text-2xl leading-relaxed text-white outline-none transition-colors placeholder:text-lg placeholder:text-white/25 focus:border-white/25 focus:bg-white/[0.06] focus:ring-2 focus:ring-white/10"
            />
          </div>

          <Keyboard layout={layout} pressed={pressed} className="max-w-[1000px]" />

          <p className="max-w-xl text-center text-xs leading-relaxed text-white/35">
            Нажимайте клавиши на своей клавиатуре — они подсветятся, а буквы появятся в
            поле ввода. Переключить вид клавиатуры между американской и английской
            можно кнопками сверху.
          </p>
        </div>
      </div>

      {/* Заглушка для телефонов и планшетов */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-6 [@media(hover:hover)_and_(pointer:fine)]:hidden">
        <Link href="/" className={backLinkClass}>
          <span aria-hidden="true">←</span> На главную
        </Link>
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-16 text-center">
          <span
            aria-hidden="true"
            className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-2xl"
          >
            ⌨
          </span>
          <h1 className="text-xl font-semibold tracking-tight">
            Тренажёр доступен только на компьютере
          </h1>
          <p className="max-w-xs text-sm leading-relaxed text-white/50">
            Клавиатурный тренажёр работает с физической клавиатурой. Откройте сайт на
            компьютере или ноутбуке — и он появится здесь.
          </p>
        </div>
      </div>
    </main>
  );
}
