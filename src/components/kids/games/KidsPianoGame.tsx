/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useRef, useState } from "react";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsShell } from "@/components/kids/KidsShell";
import { kidsImg } from "@/components/kids/games/KidsStage";

const KEY_COUNT = 10;
// Геометрия клавиш на картинке piano (640×432): 10 белых клавиш внизу.
const KEYS = Array.from({ length: KEY_COUNT }, (_, i) => ({
  leftPct: ((76 + i * 50) / 640) * 100,
  topPct: (318 / 432) * 100,
  widthPct: (50 / 640) * 100,
  heightPct: (102 / 432) * 100,
}));
const KEYBOARD_ORDER = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export default function KidsPianoGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const [active, setActive] = useState<Set<number>>(new Set());
  const timersRef = useRef<Map<number, number>>(new Map());
  const audioRef = useRef(audio);
  audioRef.current = audio;

  const press = useCallback((index: number) => {
    if (index < 0 || index >= KEY_COUNT) return;
    audioRef.current.playSfx(`pianino${index + 1}`);
    setActive((prev) => {
      const next = new Set(prev);
      next.add(index);
      return next;
    });
    const timers = timersRef.current;
    const old = timers.get(index);
    if (old) window.clearTimeout(old);
    const id = window.setTimeout(() => {
      timers.delete(index);
      setActive((prev) => {
        const next = new Set(prev);
        next.delete(index);
        return next;
      });
    }, 650);
    timers.set(index, id);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      const idx = KEYBOARD_ORDER.indexOf(e.key);
      if (idx >= 0) {
        e.preventDefault();
        press(idx);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const timers = timersRef.current;
    const audioApi = audioRef.current;
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      for (const id of timers.values()) window.clearTimeout(id);
      timers.clear();
      audioApi.stopAll();
    };
  }, [press]);

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <div className="mx-auto mt-4 w-full max-w-[600px] rounded-[30px] border border-black/10 bg-gradient-to-b from-white to-amber-50 p-3 shadow-2xl shadow-black/15 sm:p-5">
        <div className="relative w-full select-none" style={{ aspectRatio: "640 / 432" }} data-testid="piano">
          <img src={kidsImg("piano")} alt="Пианино" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full object-contain" />
          {Array.from({ length: KEY_COUNT }, (_, i) =>
            active.has(i) ? (
              <img
                key={`note-${i}`}
                src={kidsImg(`piano${i + 1}`)}
                alt=""
                draggable={false}
                data-testid={`piano-overlay-${i}`}
                className="pointer-events-none absolute inset-0 h-full w-full object-contain"
              />
            ) : null,
          )}
          {KEYS.map((k, i) => (
            <button
              key={`key-${i}`}
              type="button"
              aria-label={`Клавиша ${i + 1}`}
              data-testid={`piano-key-${i}`}
              className="absolute cursor-pointer rounded-b-lg border-0 bg-transparent p-0 transition-colors hover:bg-amber-200/30 active:bg-amber-300/50"
              style={{ left: `${k.leftPct}%`, top: `${k.topPct}%`, width: `${k.widthPct}%`, height: `${k.heightPct}%`, touchAction: "none" }}
              onPointerDown={(e) => {
                e.preventDefault();
                press(i);
              }}
            />
          ))}
        </div>
        <p className="mt-3 text-center text-sm text-foreground/55">
          Нажимайте на клавиши пианино — каждая играет свою ноту. Клавиши <b className="text-foreground/75">1 2 3 4 5 6 7 8 9 0</b> на клавиатуре тоже работают.
        </p>
      </div>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Можно нажимать клавиши по очереди или одновременно — попробуйте сыграть знакомую мелодию!
      </p>
    </KidsShell>
  );
}
