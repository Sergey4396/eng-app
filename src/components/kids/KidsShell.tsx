"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import type { ReactNode } from "react";
import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";
import { KIDS_PUPIL_LEVELS } from "@/lib/kidsData";
import { useKidsStore, kidsSetLevel, kidsAdjustCarrots } from "@/lib/kidsStore";
import { useAuth } from "@/components/AuthProvider";

export const KIDS_CARROT_ICON = KIDS_IMAGE_MAP["moleCarrot"];

export function carrotsLabel(n: number): string {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return "морковок";
  if (last === 1) return "морковка";
  if (last >= 2 && last <= 4) return "морковки";
  return "морковок";
}

export function CarrotIcon({ size = 22, className = "" }: { size?: number; className?: string }) {
  return (
    <img
      src={KIDS_CARROT_ICON}
      alt=""
      draggable={false}
      style={{ width: size, height: size }}
      className={`inline-block shrink-0 object-contain ${className}`}
    />
  );
}

export function CarrotBadge({ className = "" }: { className?: string }) {
  const { carrots } = useKidsStore();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-900 shadow-sm dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200 ${className}`}
      title={`${carrots} ${carrotsLabel(carrots)}`}
      data-testid="carrots-badge"
    >
      <CarrotIcon size={24} />
      <span data-testid="carrots-count">{carrots}</span>
      <span className="font-medium opacity-70">{carrotsLabel(carrots)}</span>
    </span>
  );
}

/**
 * Кнопки «−10 / +10 морковок» для тестирования. Видны только вошедшим пользователям
 * (существующим аккаунтам), гостям не показываются.
 */
export function CarrotAdminButtons() {
  const { user, loading } = useAuth();
  if (loading || !user) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-foreground/15 bg-white/70 p-1 shadow-sm dark:bg-white/5" role="group" aria-label="Изменить морковки на 10" data-testid="carrots-admin">
      <button
        type="button"
        aria-label="Убавить 10 морковок"
        title="Убавить 10 морковок"
        data-testid="carrots-minus-10"
        onClick={() => kidsAdjustCarrots(-10)}
        className="flex h-8 min-w-9 items-center justify-center rounded-full px-2 text-sm font-bold text-foreground/70 transition-colors hover:bg-foreground/10 hover:text-foreground active:scale-95"
      >
        −10
      </button>
      <button
        type="button"
        aria-label="Прибавить 10 морковок"
        title="Прибавить 10 морковок"
        data-testid="carrots-plus-10"
        onClick={() => kidsAdjustCarrots(10)}
        className="flex h-8 min-w-9 items-center justify-center rounded-full px-2 text-sm font-bold text-amber-900 transition-colors hover:bg-amber-200 active:scale-95 dark:text-amber-200 dark:hover:bg-amber-400/20"
      >
        +10
      </button>
    </span>
  );
}

export function KidsLevelPicker({ className = "" }: { className?: string }) {
  const { level } = useKidsStore();
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-foreground/45">
          Уровень словаря и тестов
        </span>
        <span className="hidden text-xs text-foreground/45 sm:inline">
          {KIDS_PUPIL_LEVELS.find((l) => l.id === level)?.titleRu}
        </span>
      </div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Уровень">
        {KIDS_PUPIL_LEVELS.map((l) => {
          const active = l.id === level;
          return (
            <button
              key={l.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => kidsSetLevel(l.id)}
              className={`shrink-0 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                active
                  ? "border-emerald-600 bg-emerald-600 text-white shadow-sm"
                  : "border-foreground/15 bg-white/70 text-foreground/70 hover:bg-white hover:text-foreground dark:bg-white/5 dark:hover:bg-white/10"
              }`}
            >
              {l.titleRu}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const NAV_ITEMS = [
  { href: "/kids/dictionary", label: "Словарь", icon: "📖" },
  { href: "/kids/tests", label: "Тесты", icon: "✏️" },
  { href: "/kids/games", label: "Игры", icon: "🎮" },
];

export function KidsSectionNav({ active }: { active: "dictionary" | "tests" | "games" }) {
  return (
    <nav className="flex items-center gap-1 rounded-full border border-foreground/10 bg-white/70 p-1 shadow-sm dark:bg-white/5" aria-label="Разделы">
      {NAV_ITEMS.map((item) => {
        const isActive = item.href.endsWith(active);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors sm:px-4 ${
              isActive
                ? "bg-foreground text-background"
                : "text-foreground/65 hover:bg-foreground/5 hover:text-foreground"
            }`}
          >
            <span aria-hidden="true" className="mr-1">
              {item.icon}
            </span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

type KidsShellProps = {
  title?: string;
  subtitle?: string;
  active?: "dictionary" | "tests" | "games";
  backHref?: string;
  backLabel?: string;
  /** Если задано — кнопка «назад» вызывает обработчик вместо перехода по ссылке. */
  onBack?: () => void;
  right?: ReactNode;
  children: ReactNode;
  wide?: boolean;
};

/** Общая «рамка» страниц раздела «Английский для детей». */
export function KidsShell({
  title,
  subtitle,
  active,
  backHref = "/",
  backLabel = "На главную",
  onBack,
  right,
  children,
  wide = false,
}: KidsShellProps) {
  const backClass =
    "inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-foreground/70 transition-colors hover:bg-white hover:text-foreground dark:bg-white/5 dark:hover:bg-white/10";
  return (
    <main className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#fffaf2] text-foreground dark:bg-[#14110d]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-amber-300/30 blur-[130px] dark:bg-amber-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-260px] right-[-160px] h-[520px] w-[620px] rounded-full bg-emerald-300/25 blur-[130px] dark:bg-emerald-500/10"
      />
      <div className={`relative z-10 mx-auto flex w-full flex-1 flex-col px-4 py-5 sm:px-6 ${wide ? "max-w-6xl" : "max-w-5xl"}`}>
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onBack ? (
              <button type="button" onClick={onBack} className={backClass} data-testid="kids-back">
                <span aria-hidden="true">←</span> {backLabel}
              </button>
            ) : (
              <Link href={backHref} className={backClass}>
                <span aria-hidden="true">←</span> {backLabel}
              </Link>
            )}
            {active && <div className="hidden sm:block"><KidsSectionNav active={active} /></div>}
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2">
            {right}
            <CarrotAdminButtons />
            <CarrotBadge />
          </div>
        </header>
        {active && (
          <div className="mt-3 sm:hidden">
            <KidsSectionNav active={active} />
          </div>
        )}
        {title && (
          <div className="mt-6">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
            {subtitle && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-foreground/60 sm:text-base">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </main>
  );
}
