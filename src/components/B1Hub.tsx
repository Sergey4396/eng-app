"use client";

import Link from "next/link";
import { B1A_GROUPS, B1A_TOTAL_ITEMS } from "@/content/b1a";
import { B1A_DICTIONARY_TOTAL_WORDS } from "@/content/b1aDictionary";
import { B1B_GROUPS, B1B_TOTAL_ITEMS } from "@/content/b1b";
import { B1B_DICTIONARY_TOTAL_WORDS } from "@/content/b1bDictionary";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";

const B1A_IDS = B1A_GROUPS.flatMap((group) => group.items.map((item) => item.id));
const B1B_IDS = B1B_GROUPS.flatMap((group) => group.items.map((item) => item.id));

export default function B1Hub() {
  const { marks, loaded } = useChecklistProgress();

  const cards = [
    {
      level: "B1.1",
      stage: "B1.1 · первая ступень",
      href: "/b1a",
      title: "Уверенное общение и повседневная жизнь",
      topics:
        "Первое впечатление и разговор о людях, отношения и конфликты, эмоции и переживания, экзамены и изучение языков, карьера и собеседование, личный бюджет и банк, устройства и инструкции, медиа и новости, телефон, письма и вежливые просьбы, аренда жилья и бытовые дела, здоровое питание и диеты, спорт и фитнес, отпуск и проблемы в пути, маршруты, билеты и пробки, экология и забота о планете, традиции, фестивали и искусство.",
      grammar:
        "Вопросы к подлежащему и дополнению · Present Perfect vs Past Simple · for / since · Present и Past Simple Passive · косвенные вопросы · артикли · герундий и инфинитив · условные предложения · относительные местоимения.",
      ids: B1A_IDS,
      totalItems: B1A_TOTAL_ITEMS,
      words: B1A_DICTIONARY_TOTAL_WORDS,
      accent: "emerald",
    },
    {
      level: "B1.2",
      stage: "B1.2 · вторая ступень",
      href: "/b1b",
      title: "Мнения, истории и планы",
      topics:
        "Past Perfect и narrative tenses, Present Perfect Continuous, used to и адаптация, будущие формы и жизненные цели, степень уверенности, условные предложения 0–2, обязанности и запреты, поддержка в трудной ситуации, догадки и предположения, изобретения и открытия, косвенная речь, достопримечательности и архитектура, рецензии и обсуждение книг и фильмов, наука и техника будущего, глобальные проблемы и решения, стресс, привычки и хорошее самочувствие.",
      grammar:
        "Past Perfect и narrative tenses · Present Perfect Continuous · used to / would / be used to · формы будущего · may / might / could · условные предложения 0–2 · модальные глаголы · пассив · косвенная речь · relative clauses.",
      ids: B1B_IDS,
      totalItems: B1B_TOTAL_ITEMS,
      words: B1B_DICTIONARY_TOTAL_WORDS,
      accent: "sky",
    },
  ] as const;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-300/20 blur-[130px] dark:bg-emerald-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-260px] right-[-160px] h-[520px] w-[620px] rounded-full bg-sky-300/20 blur-[130px] dark:bg-sky-500/10"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-foreground/60 transition-colors hover:text-foreground"
          >
            <span aria-hidden="true">←</span> На главную
          </Link>
          <Link
            href="/a2"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            ← Повторить A2
          </Link>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень B1 · две ступени
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Английский B1: уверенное владение основами
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            B1 заметно больше A2: примерно вдвое больше грамматики (Past Perfect и Present Perfect
            Continuous, пассив, косвенная речь, условные предложения, модальные глаголы, герундий и
            инфинитив, относительные придаточные) и около 1000 новых слов. Поэтому мы разделили его
            на две ступени — каждая по объёму как A2: 16 тем, уроки, словарь и итоговый тест. Обе
            ступени уже открыты.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {cards.map((card) => {
              const solid = card.ids.filter((id) => marks[id] === 3).length;
              const marked = card.ids.filter((id) => marks[id] !== undefined).length;
              const percent =
                card.ids.length > 0 ? Math.round((solid / card.ids.length) * 100) : 0;
              const first = card.level === "B1.1";
              const accentBar = first ? "bg-emerald-500" : "bg-sky-500";
              const accentCard = first
                ? "border-emerald-500/25 bg-emerald-500/[0.05] shadow-emerald-900/[0.04]"
                : "border-sky-500/25 bg-sky-500/[0.05] shadow-sky-900/[0.04]";
              const accentBadge = first
                ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                : "border-sky-500/25 bg-sky-500/10 text-sky-700 dark:text-sky-300";

              return (
                <section
                  key={card.level}
                  className={`flex flex-col rounded-3xl border p-5 shadow-lg sm:p-6 ${accentCard}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider ${accentBadge}`}
                    >
                      {card.stage}
                    </span>
                    <span className="rounded-full border border-foreground/10 bg-background/70 px-2 py-0.5 text-[11px] font-medium text-foreground/55">
                      16 тем
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold tracking-tight">{card.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">{card.topics}</p>
                  <p className="mt-2 text-xs leading-relaxed text-foreground/50">{card.grammar}</p>

                  <div className="mt-4 rounded-2xl border border-foreground/10 bg-background/70 p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                      <span className="text-foreground/60">
                        Чек-лист: твёрдо знаю{" "}
                        <span className="font-semibold text-foreground">{solid}</span> из{" "}
                        {card.ids.length}
                      </span>
                      <span className="text-xs tabular-nums text-foreground/45">{percent}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                      <span
                        className={`block h-full rounded-full transition-all ${accentBar} ${loaded ? "" : "opacity-50"}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                    <p className="mt-2 text-xs tabular-nums text-foreground/45">
                      Отмечено пунктов: {marked} из {card.ids.length} · {card.totalItems} пунктов ·{" "}
                      {card.words} слов · 16 уроков · итоговый тест
                    </p>
                  </div>

                  <Link
                    href={card.href}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                  >
                    Открыть {card.level} <span aria-hidden="true">→</span>
                  </Link>
                </section>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/55">
            <span>Повторить базу:</span>
            <Link href="/a0" className="underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
              A0
            </Link>
            <Link href="/a1" className="underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
              A1
            </Link>
            <Link href="/a2" className="underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
              A2
            </Link>
            <span className="ml-auto">
              Следующий уровень:{" "}
              <Link href="/b2" className="font-medium text-foreground/80 underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
                B2 →
              </Link>
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
