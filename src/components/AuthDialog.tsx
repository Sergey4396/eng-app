"use client";

import { useEffect, useState, type FormEvent } from "react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

export type AuthMode = "signin" | "signup";

type AuthDialogProps = {
  initialMode: AuthMode;
  onClose: () => void;
};

const inputClass =
  "w-full rounded-lg border border-foreground/15 bg-transparent px-3 py-2 text-sm outline-none transition-colors placeholder:text-foreground/35 focus:border-foreground/50 focus:ring-2 focus:ring-foreground/10";

const primaryButtonClass =
  "w-full rounded-lg bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60";

function translateAuthError(message: string): string {
  const text = message.toLowerCase();

  if (text.includes("invalid login credentials")) {
    return "Неверный email или пароль.";
  }
  if (text.includes("email not confirmed")) {
    return "Email ещё не подтверждён. Проверьте почту и перейдите по ссылке из письма.";
  }
  if (text.includes("user already registered")) {
    return "Пользователь с таким email уже зарегистрирован. Попробуйте войти.";
  }
  if (text.includes("password should be at least") || text.includes("signup requires a valid password")) {
    return "Пароль должен быть не короче 6 символов.";
  }
  if (text.includes("unable to validate email") || text.includes("invalid email")) {
    return "Похоже, email указан с ошибкой.";
  }
  if (text.includes("rate limit") || text.includes("too many")) {
    return "Слишком много попыток. Подождите немного и попробуйте снова.";
  }
  if (text.includes("failed to fetch") || text.includes("network")) {
    return "Не удалось связаться с сервером. Проверьте подключение к интернету.";
  }

  return message;
}

export default function AuthDialog({ initialMode, onClose }: AuthDialogProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setError(null);
    setNotice(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (!isSupabaseConfigured || !supabase) {
      setError("Авторизация пока не настроена: не заданы ключи Supabase.");
      return;
    }

    setSubmitting(true);
    try {
      const cleanEmail = email.trim();

      if (mode === "signin") {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password,
        });
        if (signInError) {
          throw signInError;
        }
        onClose();
        return;
      }

      const cleanName = name.trim();
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: { display_name: cleanName },
          emailRedirectTo: window.location.origin,
        },
      });
      if (signUpError) {
        throw signUpError;
      }

      if (data.session) {
        onClose();
      } else {
        setPassword("");
        setNotice(
          `Мы отправили письмо на ${cleanEmail}. Перейдите по ссылке из него, чтобы подтвердить аккаунт, а затем войдите.`,
        );
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      setError(translateAuthError(message));
    } finally {
      setSubmitting(false);
    }
  }

  const isSignUp = mode === "signup";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-dialog-title"
        className="relative w-full max-w-sm rounded-2xl border border-foreground/10 bg-background p-6 text-foreground shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-foreground/50 transition-colors hover:bg-foreground/5 hover:text-foreground"
        >
          ✕
        </button>

        <h2 id="auth-dialog-title" className="pr-8 text-xl font-semibold tracking-tight">
          {isSignUp ? "Создать аккаунт" : "С возвращением"}
        </h2>
        <p className="mt-1 text-sm text-foreground/60">
          {isSignUp ? "Пара шагов — и можно учиться." : "Войдите, чтобы продолжить обучение."}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-1 rounded-lg bg-foreground/5 p-1">
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              !isSignUp ? "bg-background shadow-sm" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            Войти
          </button>
          <button
            type="button"
            onClick={() => switchMode("signup")}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
              isSignUp ? "bg-background shadow-sm" : "text-foreground/60 hover:text-foreground"
            }`}
          >
            Регистрация
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
          {isSignUp && (
            <label className="flex flex-col gap-1.5 text-sm font-medium">
              Как вас зовут
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
                minLength={2}
                maxLength={30}
                autoComplete="given-name"
                placeholder="Например, Сергей"
                className={inputClass}
              />
            </label>
          )}

          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              autoComplete="email"
              placeholder="you@example.com"
              className={inputClass}
            />
          </label>

          <label className="flex flex-col gap-1.5 text-sm font-medium">
            Пароль
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              placeholder={isSignUp ? "Минимум 6 символов" : "Ваш пароль"}
              className={inputClass}
            />
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/25 bg-red-500/10 px-3 py-2 text-sm text-red-600 dark:text-red-400"
            >
              {error}
            </p>
          )}

          {notice && (
            <p
              role="status"
              className="rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-400"
            >
              {notice}
            </p>
          )}

          <button type="submit" disabled={submitting} className={primaryButtonClass}>
            {submitting ? "Минутку…" : isSignUp ? "Зарегистрироваться" : "Войти"}
          </button>
        </form>
      </div>
    </div>
  );
}
