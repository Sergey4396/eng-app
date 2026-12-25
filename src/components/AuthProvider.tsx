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
import {
  ApiError,
  apiLogin,
  apiLogout,
  apiMe,
  apiRegister,
  getToken,
  setToken,
  type AuthUser,
} from "@/lib/api";

/** Тариф пользователя. Пока у всех "free"; "premium" появится вместе с подписками. */
export type Plan = "free" | "premium";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  plan: Plan;
  isPremium: boolean;
  /** Имя для приветствия: из регистрации, иначе email. */
  displayName: string;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

/** Заглушка до появления таблицы subscriptions: позже здесь будет план из БД. */
function getPlan(): Plan {
  return "free";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  // При загрузке страницы проверяем сохранённый токен сессии.
  useEffect(() => {
    let active = true;
    const token = getToken();
    if (!token) {
      // Откладываем обновление состояния на следующий тик, чтобы не делать setState синхронно в эффекте.
      const timer = window.setTimeout(() => {
        if (active) {
          setLoading(false);
        }
      }, 0);
      return () => {
        active = false;
        window.clearTimeout(timer);
      };
    }

    apiMe()
      .then(({ user: remoteUser }) => {
        if (active) {
          setUser(remoteUser);
        }
      })
      .catch((err: unknown) => {
        if (err instanceof ApiError && err.status === 401) {
          setToken(null);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await apiLogin({ email, password });
    setToken(result.token);
    setUser(result.user);
  }, []);

  const signUp = useCallback(async (email: string, password: string, displayName: string) => {
    const result = await apiRegister({ email, password, displayName });
    setToken(result.token);
    setUser(result.user);
  }, []);

  const signOut = useCallback(async () => {
    try {
      await apiLogout();
    } catch {
      // даже если сервер недоступен, выходим локально
    }
    setToken(null);
    setUser(null);
  }, []);

  // Экраны уже читают plan/isPremium — останется подставить реальный план из БД.
  const plan: Plan = getPlan();

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      plan,
      isPremium: plan === "premium",
      displayName: user ? user.displayName || user.email : "",
      signIn,
      signUp,
      signOut,
    }),
    [user, loading, plan, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
