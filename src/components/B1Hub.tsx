"use client";

import Link from "next/link";
import { B1A_GROUPS, B1A_TOTAL_ITEMS } from "@/content/b1a";
import { B1A_DICTIONARY_TOTAL_WORDS } from "@/content/b1aDictionary";
import { useChecklistProgress } from "@/hooks/useChecklistProgress";

const B1A_IDS = B1A_GROUPS.flatMap((group) => group.items.map((item) => item.id));

export default function B1Hub() {
  const { marks, loaded } = useChecklistProgress();
  const solid = B1A_IDS.filter((id) => marks[id] === 3).length;
  const marked = B1A_IDS.filter((id) => marks[id] !== undefined).length;
  const percent = B1A_IDS.length > 0 ? Math.round((solid / B1A_IDS.length) * 100) : 0;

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
            на две ступени — каждая по объёму как A2: 16 тем, уроки, словарь и итоговый тест.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {/* B1.1 */}
            <section className="flex flex-col rounded-3xl border border-emerald-500/25 bg-emerald-500/[0.05] p-5 shadow-lg shadow-emerald-900/[0.04] sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  B1.1 · первая ступень
                </span>
                <span className="rounded-full border border-foreground/10 bg-background/70 px-2 py-0.5 text-[11px] font-medium text-foreground/55">
                  16 тем
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold tracking-tight">
                Уверенное общение и повседневная жизнь
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/65">
                Люди и первое впечатление, друзья и отношения, чувства, учёба, работа и карьера,
                деньги и покупки, технологии, медиа и новости, общение, дом и быт, здоровое питание,
                спорт, путешествия, город и транспорт, природа и экология, культура и праздники.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-foreground/50">
                Вопросы к подлежащему и дополнению · Present Perfect vs Past Simple · for / since ·
                Present и Past Simple Passive · косвенные вопросы · артикли · герундий и инфинитив ·
                условные предложения · относительные местоимения.
              </p>

              <div className="mt-4 rounded-2xl border border-foreground/10 bg-background/70 p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                  <span className="text-foreground/60">
                    Чек-лист: твёрдо знаю{" "}
                    <span className="font-semibold text-foreground">{solid}</span> из {B1A_IDS.length}
                  </span>
                  <span className="text-xs tabular-nums text-foreground/45">{percent}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                  <span
                    className={`block h-full rounded-full bg-emerald-500 transition-all ${loaded ? "" : "opacity-50"}`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="mt-2 text-xs tabular-nums text-foreground/45">
                  Отмечено пунктов: {marked} из {B1A_IDS.length} · {B1A_TOTAL_ITEMS} пунктов ·{" "}
                  {B1A_DICTIONARY_TOTAL_WORDS} слов · 16 уроков · итоговый тест
                </p>
              </div>

              <Link
                href="/b1a"
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
              >
                Открыть B1.1 <span aria-hidden="true">→</span>
              </Link>
            </section>

            {/* B1.2 */}
            <section
              className="flex flex-col rounded-3xl border border-dashed border-foreground/15 bg-foreground/[0.02] p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex items-center rounded-full border border-foreground/15 bg-foreground/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-foreground/50">
                  B1.2 · вторая ступень
                </span>
                <span className="rounded-full border border-amber-500/30 bg-amber-400/10 px-2 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-200">
                  Скоро
                </span>
              </div>
              <h2 className="mt-3 text-xl font-bold tracking-tight text-foreground/70">
                Мнения, истории и планы
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground/50">
                Вторая половина B1: Past Perfect и narrative tenses, Present Perfect Continuous,
                used to / would и be used to, будущие формы, модальные глаголы совета и догадки,
                косвенная речь, relative clauses, пассив, условные предложения 1–2, наука,
                экология и здоровый образ жизни.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-foreground/40">
                16 тем · ~145 пунктов · ~500 новых слов · 16 уроков · словарь · итоговый тест.
                Появится после B1.1.
              </p>
              <div className="mt-4 rounded-2xl border border-foreground/10 bg-background/40 p-4 text-xs text-foreground/45">
                Прогресс по B1.2 откроется вместе с курсом. А пока можно пройти B1.1 — он уже
                доступен.
              </div>
              <span className="mt-5 inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full border border-foreground/10 px-5 py-2.5 text-sm font-semibold text-foreground/35">
                В разработке
              </span>
            </section>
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
          </div>
        </div>
      </div>
    </main>
  );
}
