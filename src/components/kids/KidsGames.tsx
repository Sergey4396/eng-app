"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useSyncExternalStore, useState } from "react";
import Link from "next/link";
import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";
import { KIDS_GAMES, KIDS_GAME_BY_ID, resolveKidsGameHash, type KidsGameId } from "@/lib/kidsTests";
import { kidsSpendCarrots, useKidsStore } from "@/lib/kidsStore";
import { CarrotIcon, KidsShell } from "@/components/kids/KidsShell";
import KidsFlyingGame from "@/components/kids/games/KidsFlyingGame";
import KidsLettersGame from "@/components/kids/games/KidsLettersGame";
import KidsSpinnerGame from "@/components/kids/games/KidsSpinnerGame";
import KidsMolesGame from "@/components/kids/games/KidsMolesGame";
import KidsCatchGame from "@/components/kids/games/KidsCatchGame";
import KidsDrawingGame from "@/components/kids/games/KidsDrawingGame";
import KidsPianoGame from "@/components/kids/games/KidsPianoGame";
import KidsRunnerGame from "@/components/kids/games/KidsRunnerGame";

function getServerHash(): string | null {
  return null;
}

function subscribeHash(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function openGame(id: KidsGameId) {
  window.location.hash = id;
}

function closeGame() {
  window.history.pushState(null, "", window.location.pathname + window.location.search);
  window.dispatchEvent(new HashChangeEvent("hashchange"));
}

function GameIcon({ game }: { game: (typeof KIDS_GAMES)[number] }) {
  if (game.id === "drawing") {
    return (
      <div className="grid h-16 w-16 shrink-0 grid-cols-2 gap-1 overflow-hidden rounded-2xl bg-white p-1 shadow-inner ring-1 ring-black/5">
        {game.icons.map((src, i) => (
          <img key={i} src={src} alt="" draggable={false} className="h-full w-full rounded-md object-cover" />
        ))}
      </div>
    );
  }
  return (
    <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-inner ring-1 ring-black/5">
      <img src={game.icons[0]} alt="" draggable={false} className="h-full w-full object-contain" />
    </div>
  );
}

function NotEnoughModal({
  gameId,
  onClose,
}: {
  gameId: KidsGameId;
  onClose: () => void;
}) {
  const { carrots } = useKidsStore();
  const game = KIDS_GAME_BY_ID[gameId];
  const missing = Math.max(0, game.price - carrots);
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      data-testid="not-enough-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm rounded-[28px] bg-white p-6 text-center text-neutral-900 shadow-2xl">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-100">
          <CarrotIcon size={56} />
        </div>
        <h2 className="mt-3 text-2xl font-extrabold">Не хватает морковок</h2>
        <p className="mt-2 text-sm leading-relaxed text-neutral-600">
          Для игры «{game.titleRu}» нужно <b>{game.price}</b> {game.price === 1 ? "морковка" : game.price < 5 ? "морковки" : "морковок"}, а у тебя <b>{carrots}</b>. Не хватает ещё <b>{missing}</b>.
        </p>
        <div className="mt-3 rounded-2xl bg-fuchsia-50 px-4 py-3 text-sm text-fuchsia-800">
          Пройди <b>бонусный тест</b> — в нём за каждый правильный ответ дают <b>×2 морковки</b>!
        </div>
        <div className="mt-5 grid gap-2">
          <a
            href="/kids/tests/#bonus"
            data-testid="not-enough-bonus"
            className="rounded-full bg-fuchsia-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-fuchsia-700"
          >
            Пройти бонусный тест ×2
          </a>
          <button
            type="button"
            data-testid="not-enough-close"
            onClick={onClose}
            className="rounded-full border border-neutral-200 bg-neutral-50 px-4 py-2.5 text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-100"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}

export default function KidsGames() {
  const hash = useSyncExternalStore(subscribeHash, () => resolveKidsGameHash(window.location.hash), getServerHash);
  const { carrots } = useKidsStore();
  const [modalGame, setModalGame] = useState<KidsGameId | null>(null);
  const closeModal = useCallback(() => setModalGame(null), []);

  const onExit = useCallback(() => {
    closeGame();
  }, []);

  if (hash) {
    if (hash === "flying") return <KidsFlyingGame onExit={onExit} />;
    if (hash === "letters") return <KidsLettersGame onExit={onExit} />;
    if (hash === "spinner") return <KidsSpinnerGame onExit={onExit} />;
    if (hash === "moles") return <KidsMolesGame onExit={onExit} />;
    if (hash === "catch") return <KidsCatchGame onExit={onExit} />;
    if (hash === "runner") return <KidsRunnerGame onExit={onExit} />;
    if (hash === "drawing") return <KidsDrawingGame onExit={onExit} />;
    if (hash === "piano") return <KidsPianoGame onExit={onExit} />;
  }

  const tryStart = (id: KidsGameId) => {
    const game = KIDS_GAME_BY_ID[id];
    if (kidsSpendCarrots(game.price)) {
      openGame(id);
    } else {
      setModalGame(id);
    }
  };

  return (
    <KidsShell
      active="games"
      title="Игры"
      subtitle="Каждая игра стоит морковок. Морковки дают в тестах: +1 за правильный ответ и +20 за тест. Если морковок не хватает — предложим бонусный тест с двойной наградой."
    >
      <div className="mt-6 grid gap-4 sm:grid-cols-2" data-testid="games-list">
        {KIDS_GAMES.map((game) => {
          const affordable = carrots >= game.price;
          const missing = game.price - carrots;
          return (
            <div
              key={game.id}
              data-testid={`game-card-${game.id}`}
              className="flex flex-col rounded-[26px] border border-black/5 bg-white/90 p-4 shadow-[0_12px_34px_-18px_rgba(80,50,10,0.35)] transition-shadow hover:shadow-[0_18px_40px_-18px_rgba(80,50,10,0.45)] dark:border-white/10 dark:bg-white/5"
            >
              <div className="flex items-start gap-3">
                <GameIcon game={game} />
                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold leading-tight">{game.titleRu}</h2>
                  <p className="mt-1 text-sm leading-snug text-foreground/60">{game.descRu}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3">
                <span
                  data-testid={`game-price-${game.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold ${
                    affordable ? "bg-amber-100 text-amber-900" : "bg-red-50 text-red-700"
                  }`}
                >
                  <CarrotIcon size={22} />
                  {game.price}
                  {!affordable && <span className="font-medium">· не хватает {missing}</span>}
                </span>
                <button
                  type="button"
                  data-testid={`game-play-${game.id}`}
                  onClick={() => tryStart(game.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-all active:scale-95 ${
                    affordable ? "bg-emerald-600 hover:bg-emerald-700" : "bg-neutral-400 hover:bg-neutral-500"
                  }`}
                >
                  Играть
                </button>
              </div>
            </div>
          );
        })}

        <Link
          href="/english-poems"
          data-testid="game-card-poems"
          className="flex flex-col justify-between rounded-[26px] border border-black/5 bg-gradient-to-br from-sky-50 to-white p-4 shadow-[0_12px_34px_-18px_rgba(30,64,175,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-lg dark:border-white/10 dark:from-sky-500/10 dark:to-white/5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-inner ring-1 ring-black/5">
              <img src={KIDS_IMAGE_MAP["initDictImage-0"]} alt="" draggable={false} className="h-12 w-12 object-contain" />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-xl font-bold leading-tight">Стихи English Poems</h2>
              <p className="mt-1 text-sm leading-snug text-foreground/60">
                Бонус без морковок: 25 коротких английских стихов с картинками, озвучкой и живыми героями.
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-bold text-emerald-800">Бесплатно</span>
            <span className="rounded-full bg-foreground px-5 py-2.5 text-sm font-bold text-background">Открыть →</span>
          </div>
        </Link>
      </div>

      {modalGame && <NotEnoughModal gameId={modalGame} onClose={closeModal} />}
    </KidsShell>
  );
}
