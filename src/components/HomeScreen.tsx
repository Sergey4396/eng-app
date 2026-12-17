"use client";

import { useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import AuthDialog, { type AuthMode } from "@/components/AuthDialog";
import { supabase } from "@/lib/supabase";

const secondaryButtonClass =
  "rounded-full border border-foreground/15 px-4 py-2 text-sm font-medium transition-colors hover:bg-foreground/5 disabled:cursor-not-allowed disabled:opacity-60";

const primaryButtonClass =
  "rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60";

export default function HomeScreen() {
  const [user, setUser] = useState<User | null>(null);
  const [dialogMode, setDialogMode] = useState<AuthMode | null>(null);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (active) {
        setUser(data.session?.user ?? null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const metadataName =
    typeof user?.user_metadata?.display_name === "string"
      ? user.user_metadata.display_name.trim()
      : "";
  const displayName = metadataName || user?.email || "";

  async function handleSignOut() {
    if (!supabase) {
      return;
    }
    setSigningOut(true);
    try {
      await supabase.auth.signOut();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center px-6">
      <header className="absolute right-4 top-4 flex items-center gap-2 sm:right-8 sm:top-6">
        {user ? (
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
        )}
      </header>

      <h1 className="text-center text-4xl font-bold tracking-tight sm:text-5xl">
        {user ? `Hello, ${displayName}` : "Hello World"}
      </h1>

      {dialogMode && (
        <AuthDialog initialMode={dialogMode} onClose={() => setDialogMode(null)} />
      )}
    </main>
  );
}
