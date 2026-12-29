"use client";

import Link from "next/link";
import { B2A_GROUPS, B2A_TOTAL_ITEMS } from "@/content/b2a";
import { B2A_DICTIONARY_TOTAL_WORDS } from "@/content/b2aDictionary";
import { B2B_GROUPS, B2B_TOTAL_ITEMS } from "@/content/b2b";
import { B2B_DICTIONARY_TOTAL_WORDS } from "@/content/b2bDictionary";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";

const B2A_IDS = B2A_GROUPS.flatMap((group) => group.items.map((item) => item.id));
const B2B_IDS = B2B_GROUPS.flatMap((group) => group.items.map((item) => item.id));

export default function B2Hub() {
  const { marks, loaded } = useChecklistProgress();

  const cards = [
    {
      level: "B2.1",
      stage: "B2.1 · первая ступень",
      href: "/b2a",
      title: "Продвинутая грамматика и лексика",
      topics:
        "Third Conditional и mixed conditionals, I wish и If only, Future Continuous и Future Perfect, пассив и have something done, reporting verbs, причастные обороты, инверсия и эмфаза, сложные относительные конструкции, модальные глаголы в прошлом, тонкости gerund и infinitive, фразовые глаголы, словообразование, устойчивые сочетания и идиомы, связки текста, эссе с мнением и формальный стиль, дискуссия и убеждение.",
      grammar:
        "Third Conditional · I wish / If only · Future Perfect · have something done · reporting verbs · participle clauses · inversion · should have / needn't have · phrasal verbs · word formation · collocations & idioms · linking words · opinion essay · debate.",
      ids: B2A_IDS,
      totalItems: B2A_TOTAL_ITEMS,
      words: B2A_DICTIONARY_TOTAL_WORDS,
      accent: "violet",
    },
    {
      level: "B2.2",
      stage: "B2.2 · вторая ступень",
      href: "/b2b",
      title: "Свободная речь: общество, культура и будущее",
      topics:
        "Общество и социальные изменения, поколения: отцы и дети, урбанизация и комфортная среда, информация и цифровая грамотность, живопись, скульптура и дизайн, биоэтика и научный прогресс, межкультурные различия и этикет, закон и справедливость, экономика и бизнес, политика и государство, критическое мышление и аргументация, волонтёрство и благотворительность, мода и самовыражение, философия и поиск смысла, потребление и реклама, религии и верования.",
      grammar:
        "Пассив · косвенная речь · условные предложения · модальные глаголы · относительные придаточные и причастные обороты · инверсия · связки текста · эссе, письмо и дискуссия на социальные и культурные темы.",
      ids: B2B_IDS,
      totalItems: B2B_TOTAL_ITEMS,
      words: B2B_DICTIONARY_TOTAL_WORDS,
      accent: "amber",
    },
  ] as const;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-violet-300/20 blur-[130px] dark:bg-violet-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-260px] right-[-160px] h-[520px] w-[620px] rounded-full bg-amber-300/20 blur-[130px] dark:bg-amber-500/10"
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
            href="/b1"
            className="text-sm text-foreground/50 transition-colors hover:text-foreground"
          >
            ← Повторить B1
          </Link>
        </header>

        <div className="py-8 sm:py-10">
          <span className="inline-flex items-center rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-foreground/60">
            Уровень B2 · две ступени
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Английский B2: свободное владение и точность
          </h1>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-foreground/65 sm:text-base">
            B2 — уровень уверенной, точной и разнообразной речи. Здесь сложная грамматика (Third
            Conditional и mixed conditionals, I wish / If only, Future Continuous и Future Perfect,
            пассив и have something done, reporting verbs, причастные обороты, инверсия, сложные
            relative clauses, модальные глаголы в прошлом), богатая лексика (фразовые глаголы,
            словообразование, устойчивые сочетания и идиомы) и навыки письма и дискуссии. Как и B1,
            мы разделили B2 на две ступени по 16 тем — каждая по объёму как A2. Обе ступени уже
            открыты.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {cards.map((card) => {
              const solid = card.ids.filter((id) => marks[id] === 3).length;
              const marked = card.ids.filter((id) => marks[id] !== undefined).length;
              const percent =
                card.ids.length > 0 ? Math.round((solid / card.ids.length) * 100) : 0;
              const first = card.level === "B2.1";
              const accentBar = first ? "bg-violet-500" : "bg-amber-500";
              const accentCard = first
                ? "border-violet-500/25 bg-violet-500/[0.05] shadow-violet-900/[0.04]"
                : "border-amber-500/30 bg-amber-500/[0.05] shadow-amber-900/[0.04]";
              const accentBadge = first
                ? "border-violet-500/25 bg-violet-500/10 text-violet-700 dark:text-violet-300"
                : "border-amber-500/30 bg-amber-500/10 text-amber-800 dark:text-amber-200";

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
            <Link href="/b1" className="underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
              B1
            </Link>
            <Link href="/a2" className="underline decoration-foreground/20 underline-offset-2 hover:text-foreground">
              A2
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
