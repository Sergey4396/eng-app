"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import AuthDialog, { type AuthMode } from "@/components/AuthDialog";
import { useAuth } from "@/components/AuthProvider";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { apiGetProfile, apiRegisterVisit } from "@/lib/api";

const secondaryButtonClass =
  "rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5 disabled:cursor-not-allowed disabled:opacity-60";

const primaryButtonClass =
  "rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60";

// Повторные открытия сайта в течение этого окна считаются одним заходом.
const VISIT_WINDOW_MS = 30 * 60 * 1000;

function lastVisitKey(userId: string): string {
  return `eng-app:last-visit-at:${userId}`;
}

function pluralizeVisits(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) {
    return "раз";
  }
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return "раза";
  }
  return "раз";
}

export default function HomeScreen() {
  const { user, loading, displayName, signOut } = useAuth();
  const isDesktop = useIsDesktop();
  const [dialogMode, setDialogMode] = useState<AuthMode | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [visitStats, setVisitStats] = useState<{ userId: string; count: number } | null>(
    null,
  );
  const visitCheckedForRef = useRef<string | null>(null);

  const userId = user?.id ?? null;

  useEffect(() => {
    if (!userId) {
      visitCheckedForRef.current = null;
      return;
    }

    if (visitCheckedForRef.current === userId) {
      return;
    }
    visitCheckedForRef.current = userId;
    const currentUserId = userId;

    async function registerVisit() {
      const now = Date.now();
      const key = lastVisitKey(currentUserId);
      const lastVisitAt = Number(window.localStorage.getItem(key) ?? 0);

      if (lastVisitAt > 0 && now - lastVisitAt < VISIT_WINDOW_MS) {
        // Заход уже учтён — просто показываем сохранённое значение.
        try {
          const { profile } = await apiGetProfile();
          setVisitStats({ userId: currentUserId, count: profile.visitCount });
        } catch (err) {
          console.error(
            "Не удалось загрузить профиль:",
            err instanceof Error ? err.message : String(err),
          );
        }
        return;
      }

      try {
        const { profile } = await apiRegisterVisit();
        window.localStorage.setItem(key, String(now));
        setVisitStats({ userId: currentUserId, count: profile.visitCount });
      } catch (err) {
        console.error(
          "register_visit failed:",
          err instanceof Error ? err.message : String(err),
        );
      }
    }

    void registerVisit();
  }, [userId]);

  const visitCount =
    user && visitStats && visitStats.userId === user.id ? visitStats.count : null;

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await signOut();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <header className="absolute right-4 top-4 flex items-center gap-2 sm:right-8 sm:top-6">
        {!loading &&
          (user ? (
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className={secondaryButtonClass}
            >
              {signingOut ? "Выходим…" : "Выйти"}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setDialogMode("signin")}
                className={secondaryButtonClass}
              >
                Войти
              </button>
              <button
                type="button"
                onClick={() => setDialogMode("signup")}
                className={primaryButtonClass}
              >
                Зарегистрироваться
              </button>
            </>
          ))}
      </header>

      <h1 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
        {user ? `Hello, ${displayName}` : "Hello World"}
      </h1>

      {user && visitCount !== null && (
        <p className="mt-4 text-center text-base text-foreground/60">
          Вы заходили на сайт {visitCount} {pluralizeVisits(visitCount)}
        </p>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/a0" className={secondaryButtonClass}>
          Английский с нуля
        </Link>
        <Link href="/a1" className={secondaryButtonClass}>
          Английский A1
        </Link>
        <Link href="/a2" className={secondaryButtonClass}>
          Английский A2
        </Link>
        <Link href="/b1" className={secondaryButtonClass}>
          Английский B1
        </Link>
        <Link href="/b2" className={secondaryButtonClass}>
          Английский B2
        </Link>
        <Link href="/a0/dictionary" className={secondaryButtonClass}>
          Словарь A0
        </Link>
        <Link href="/poems" className={secondaryButtonClass}>
          Стихи ABC
        </Link>
        <Link href="/english-poems" className={secondaryButtonClass}>
          English Poems
        </Link>
        <Link href="/kids" className={secondaryButtonClass}>
          Английский для детей
        </Link>
        <Link href="/paint" className={secondaryButtonClass}>
          Раскраски
        </Link>
        <Link href="/level-test" className={secondaryButtonClass}>
          Тест на уровень
        </Link>
        {isDesktop && (
          <Link href="/trainer" className={secondaryButtonClass}>
            Клавиатурный тренажёр
          </Link>
        )}
      </div>

      {dialogMode && (
        <AuthDialog initialMode={dialogMode} onClose={() => setDialogMode(null)} />
      )}
    </main>
  );
}
