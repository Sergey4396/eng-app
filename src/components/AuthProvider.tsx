"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

/** Тариф пользователя. Пока у всех "free"; "premium" появится вместе с подписками. */
export type Plan = "free" | "premium";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  plan: Plan;
  isPremium: boolean;
  /** Имя для приветствия: из регистрации, иначе email. */
  displayName: string;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** Заглушка до появления таблицы subscriptions: позже здесь будет план из БД. */
function getPlan(): Plan {
  return "free";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(() => Boolean(supabase));

  useEffect(() => {
    if (!supabase) {
      return;
    }

    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) {
        return;
      }
      setUser(data.session?.user ?? null);
      setLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) {
      return;
    }
    await supabase.auth.signOut();
  }, []);

  // Экраны уже читают plan/isPremium — останется подставить реальный план из БД.
  const plan: Plan = getPlan();

  const value = useMemo<AuthContextValue>(() => {
    const metadataName =
      typeof user?.user_metadata?.display_name === "string"
        ? user.user_metadata.display_name.trim()
        : "";

    return {
      user,
      loading,
      plan,
      isPremium: plan === "premium",
      displayName: metadataName || user?.email || "",
      signOut,
    };
  }, [user, loading, plan, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return context;
}
