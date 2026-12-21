/* eslint-disable react-hooks/refs -- игры намеренно используют императивные ref-объекты, DOM-элементы и rAF-цикл */
"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { KIDS_LEVEL_BY_ID, type KidsWord } from "@/lib/kidsData";
import { useKidsAudio } from "@/hooks/useKidsAudio";
import { KidsShell } from "@/components/kids/KidsShell";
import { useStageSize } from "@/components/kids/games/KidsStage";

type FlyItem = {
  id: number;
  word: KidsWord;
  image: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  dragging: boolean;
  moved: number;
  el: HTMLImageElement | null;
};

const MAX_ITEMS = 20;
const INITIAL_ITEMS = 7;

function applyItem(it: FlyItem) {
  const el = it.el;
  if (!el) return;
  el.style.width = `${it.size}px`;
  el.style.height = `${it.size}px`;
  el.style.transform = `translate(${it.x - it.size / 2}px, ${it.y - it.size / 2}px) rotate(${it.rot}rad)`;
}

function makeItem(id: number, w: number, h: number, size: number): FlyItem {
  const words = KIDS_LEVEL_BY_ID.lvl1.words;
  const word = words[Math.floor(Math.random() * words.length)];
  const image = word.img[Math.floor(Math.random() * word.img.length)] ?? "";
  const s = Math.round(size * (0.85 + Math.random() * 0.35));
  const speed = 45 + Math.random() * 95;
  const angle = Math.random() * Math.PI * 2;
  const margin = s / 2 + 8;
  return {
    id,
    word,
    image,
    x: margin + Math.random() * Math.max(1, w - margin * 2),
    y: margin + Math.random() * Math.max(1, h * 0.72 - margin),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    size: s,
    rot: (Math.random() - 0.5) * 0.5,
    vr: (Math.random() - 0.5) * 0.9,
    dragging: false,
    moved: 0,
    el: null,
  };
}

export default function KidsFlyingGame({ onExit }: { onExit: () => void }) {
  const audio = useKidsAudio();
  const { ref: stageRef, size } = useStageSize<HTMLDivElement>();
  const [items, setItems] = useState<FlyItem[]>([]);
  const itemsRef = useRef<FlyItem[]>([]);
  const nextIdRef = useRef(1);
  const activeRef = useRef<{ item: FlyItem; pointerId: number; lastX: number; lastY: number; lastT: number; vx: number; vy: number } | null>(null);
  const sizeRef = useRef(size);
  sizeRef.current = size;
  const audioRef = useRef(audio);
  audioRef.current = audio;

  // Первые 7 картинок появляются, когда известен размер поля.
  useEffect(() => {
    if (size.w < 50 || size.h < 50 || itemsRef.current.length > 0) return;
    const base = Math.min(size.w, size.h) * 0.21;
    const created: FlyItem[] = [];
    for (let i = 0; i < INITIAL_ITEMS; i += 1) {
      created.push(makeItem(nextIdRef.current++, size.w, size.h, base));
    }
    itemsRef.current = created;
    setItems([...created]);
  }, [size.w, size.h]);

  // Анимация полёта.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const { w, h } = sizeRef.current;
      if (w > 0 && h > 0) {
        for (const it of itemsRef.current) {
          if (!it.dragging) {
            it.x += it.vx * dt;
            it.y += it.vy * dt;
            it.rot += it.vr * dt;
            const half = it.size / 2;
            if (it.x < half) {
              it.x = half;
              it.vx = Math.abs(it.vx) * 0.92;
            } else if (it.x > w - half) {
              it.x = w - half;
              it.vx = -Math.abs(it.vx) * 0.92;
            }
            if (it.y < half) {
              it.y = half;
              it.vy = Math.abs(it.vy) * 0.92;
            } else if (it.y > h - half) {
              it.y = h - half;
              it.vy = -Math.abs(it.vy) * 0.92;
            }
          }
          applyItem(it);
        }
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    const audioApi = audioRef.current;
    return () => {
      audioApi.stopAll();
    };
  }, []);

  const localPoint = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    const p = localPoint(e);
    let hit: FlyItem | null = null;
    for (let i = itemsRef.current.length - 1; i >= 0; i -= 1) {
      const it = itemsRef.current[i];
      if (Math.abs(p.x - it.x) <= it.size / 2 && Math.abs(p.y - it.y) <= it.size / 2) {
        hit = it;
        break;
      }
    }
    if (!hit) return;
    e.preventDefault();
    hit.dragging = true;
    hit.moved = 0;
    hit.vx = 0;
    hit.vy = 0;
    // Поднимаем картинку наверх списка.
    itemsRef.current = [...itemsRef.current.filter((x) => x !== hit), hit];
    setItems([...itemsRef.current]);
    activeRef.current = { item: hit, pointerId: e.pointerId, lastX: p.x, lastY: p.y, lastT: performance.now(), vx: 0, vy: 0 };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const act = activeRef.current;
    if (!act || act.pointerId !== e.pointerId) return;
    const p = localPoint(e);
    const it = act.item;
    const { w, h } = sizeRef.current;
    const nx = Math.max(it.size / 2, Math.min(w - it.size / 2, p.x));
    const ny = Math.max(it.size / 2, Math.min(h - it.size / 2, p.y));
    const now = performance.now();
    const dt = (now - act.lastT) / 1000;
    if (dt > 0.006 && dt < 0.3) {
      const ivx = (nx - act.lastX) / dt;
      const ivy = (ny - act.lastY) / dt;
      act.vx = act.vx * 0.45 + ivx * 0.55;
      act.vy = act.vy * 0.45 + ivy * 0.55;
      it.moved += Math.hypot(nx - act.lastX, ny - act.lastY);
      act.lastX = nx;
      act.lastY = ny;
      act.lastT = now;
    }
    it.x = nx;
    it.y = ny;
    it.rot += 0.01 * (it.vx >= 0 ? 1 : -1);
    applyItem(it);
  };

  const onUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const act = activeRef.current;
    if (!act || act.pointerId !== e.pointerId) return;
    activeRef.current = null;
    const it = act.item;
    it.dragging = false;
    // Если палец замер перед отпусканием — считаем, что броска нет.
    if (performance.now() - act.lastT > 140) {
      act.vx = 0;
      act.vy = 0;
    }
    const maxV = 1500;
    const speed = Math.hypot(act.vx, act.vy);
    const k = speed > maxV ? maxV / speed : 1;
    it.vx = act.vx * k;
    it.vy = act.vy * k;
    const finalSpeed = Math.hypot(it.vx, it.vy);
    if (finalSpeed > 420 && it.word.fast) {
      audio.playSfx(`fast:${it.word.en}`);
    } else if (it.moved < 9) {
      audio.playWord(it.word.audio);
    }
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const addItem = () => {
    if (itemsRef.current.length >= MAX_ITEMS || size.w < 50) return;
    const base = Math.min(size.w, size.h) * 0.21;
    const it = makeItem(nextIdRef.current++, size.w, size.h, base);
    itemsRef.current = [...itemsRef.current, it];
    setItems([...itemsRef.current]);
    audio.playSfx("ding", 0.5);
  };

  return (
    <KidsShell active="games" backLabel="К играм" onBack={onExit}>
      <div
        ref={stageRef}
        data-testid="flying-stage"
        className="relative mt-4 w-full flex-1 touch-none select-none overflow-hidden rounded-[28px] border border-black/10 shadow-2xl shadow-black/20"
        style={{ height: "min(72vh, 740px)", minHeight: 380, touchAction: "none", background: "linear-gradient(180deg, #bfe9ff 0%, #e8f7ff 55%, #fff7e0 100%)" }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onContextMenu={(e) => e.preventDefault()}
      >
        {items.map((item) => (
          <img
            key={item.id}
            ref={(el) => {
              item.el = el;
              applyItem(item);
            }}
            src={item.image}
            alt={item.word.en}
            draggable={false}
            data-testid="flying-item"
            data-fly-id={item.id}
            data-word={item.word.en}
            className="pointer-events-none absolute left-0 top-0 max-w-none select-none object-contain drop-shadow-md will-change-transform"
          />
        ))}
        <button
          type="button"
          data-testid="flying-add"
          aria-label="Добавить картинку"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={addItem}
          disabled={items.length >= MAX_ITEMS}
          className="absolute bottom-4 left-4 z-20 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-orange-500 text-3xl font-black leading-none text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-40"
        >
          +
        </button>
        <span className="pointer-events-none absolute bottom-6 right-4 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-neutral-600 backdrop-blur">
          Картинок: {items.length} / {MAX_ITEMS}
        </span>
      </div>
      <p className="mx-auto mt-3 max-w-2xl text-center text-xs leading-relaxed text-foreground/50">
        Толкайте картинки пальцем или мышью: если сильно бросить картинку — она произнесёт слово по-английски. Нажмите на картинку без движения, чтобы услышать слово. Кнопка «+» добавляет ещё картинку.
      </p>
    </KidsShell>
  );
}
