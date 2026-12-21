"use client";

/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";
import { kidsDictionaryWords, kidsPupilLevel } from "@/lib/kidsData";
import { KIDS_GAMES } from "@/lib/kidsTests";
import { useKidsStore } from "@/lib/kidsStore";
import { KidsLevelPicker, KidsShell } from "@/components/kids/KidsShell";

function SectionCard({
  href,
  icon,
  title,
  subtitle,
  bullets,
  accent,
  testId,
}: {
  href: string;
  icon: string;
  title: string;
  subtitle: string;
  bullets: string[];
  accent: string;
  testId: string;
}) {
  return (
    <Link
      href={href}
      data-testid={testId}
      className="group relative flex flex-col overflow-hidden rounded-[28px] border border-black/5 bg-white/85 p-5 shadow-[0_14px_40px_-18px_rgba(80,50,10,0.35)] transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_20px_50px_-18px_rgba(80,50,10,0.45)] active:scale-[0.99] sm:p-6 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div aria-hidden="true" className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full blur-2xl ${accent}`} />
      <div className="relative flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white shadow-inner ring-1 ring-black/5 dark:bg-white/10">
          <img src={icon} alt="" draggable={false} className="h-12 w-12 object-contain transition-transform group-hover:scale-110" />
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold sm:text-2xl">{title}</h2>
          <p className="mt-1 text-sm text-foreground/60">{subtitle}</p>
        </div>
      </div>
      <ul className="relative mt-4 space-y-1.5 text-sm leading-snug text-foreground/70">
        {bullets.map((b) => (
          <li key={b} className="flex gap-2">
            <span aria-hidden="true" className="text-amber-500">•</span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <span className="relative mt-5 inline-flex items-center gap-2 self-start rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition-opacity group-hover:opacity-90">
        Открыть <span aria-hidden="true">→</span>
      </span>
    </Link>
  );
}

export default function KidsHub() {
  const { level } = useKidsStore();
  const pupil = kidsPupilLevel(level);
  const words = kidsDictionaryWords(pupil);
  const minPrice = Math.min(...KIDS_GAMES.map((g) => g.price));

  return (
    <KidsShell title="Английский для детей" subtitle="Детский словарь с картинками и озвучкой, тесты, за которые дают морковки, и игры, которые на эти морковки можно играть.">
      <div className="mt-7 grid gap-4 lg:grid-cols-3 lg:items-start">
        <div className="lg:col-span-3">
          <div className="rounded-[24px] border border-black/5 bg-white/70 p-4 shadow-sm sm:p-5 dark:border-white/10 dark:bg-white/5">
            <KidsLevelPicker />
            <p className="mt-3 text-xs leading-relaxed text-foreground/50">
              Сейчас открыт раздел «{pupil.titleRu}»: в словаре {words.length} слов, тесты — по программе уровня.
              Уровень можно сменить в любой момент.
            </p>
          </div>
        </div>

        <SectionCard
          href="/kids/dictionary"
          icon={KIDS_IMAGE_MAP["initDictImage-0"]}
          title="Словарь"
          subtitle={`${words.length} слов с картинками и озвучкой`}
          bullets={[
            "У каждого слова — три картинки и голос носителя",
            "Английское слово и перевод на русский",
            "5 уровней: слова, животные и одежда, числа, глаголы, прилагательные",
          ]}
          accent="bg-emerald-300/40"
          testId="hub-dictionary"
        />
        <SectionCard
          href="/kids/tests"
          icon={KIDS_IMAGE_MAP["initTestImage-0"]}
          title="Тесты"
          subtitle="41 тест по уровням + бонусный тест ×2"
          bullets={[
            "20 вопросов: показываем слово — выбираешь картинку",
            "+1 морковка за правильный ответ, +20 за пройденный тест",
            "Ошибся — тест покажет правильную картинку и не отнимет морковку",
          ]}
          accent="bg-sky-300/40"
          testId="hub-tests"
        />
        <SectionCard
          href="/kids/games"
          icon={KIDS_IMAGE_MAP["initGameImage-0"]}
          title="Игры"
          subtitle={`${KIDS_GAMES.length} игр за морковки — от ${minPrice} морковок`}
          bullets={[
            "Летающие картинки, падение букв, спиннеры, кроты",
            "Ёжик ловит яблоки, рисование и пианино",
            "Не хватает морковок — пройди бонусный тест с двойной наградой",
          ]}
          accent="bg-orange-300/40"
          testId="hub-games"
        />
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-black/5 bg-white/60 px-5 py-4 text-sm text-foreground/60 dark:border-white/10 dark:bg-white/5">
        <p>
          Морковки и рекорды сохраняются в этом браузере. Сначала заработайте морковки в тестах — потом тратьте их в играх.
        </p>
        <Link href="/english-poems" className="font-medium text-foreground/75 underline decoration-amber-400 decoration-2 underline-offset-4 hover:text-foreground">
          Ещё стихи: English Poems →
        </Link>
      </div>
    </KidsShell>
  );
}
