"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { KIDS_IMAGE_MAP } from "@/lib/kidsAssets";

export const KL_W = 375;
export const KL_H = 667;

export function kidsImg(name: string): string {
  return KIDS_IMAGE_MAP[name] ?? "";
}

/** Размер DOM-элемента (для игровых полей). */
export function useStageSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      setSize((prev) => (Math.abs(prev.w - r.width) < 0.5 && Math.abs(prev.h - r.height) < 0.5 ? prev : { w: r.width, h: r.height }));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, size };
}

export type LogicalPoint = { x: number; y: number };

type KidsScaledStageProps = {
  children: ReactNode;
  className?: string;
  maxWidth?: number;
  testId?: string;
  onDown?: (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => void;
  onMove?: (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => void;
  onUp?: (p: LogicalPoint, e: React.PointerEvent<HTMLDivElement>) => void;
  bg?: string;
};

/**
 * Сцена 375×667 логических пикселей (как экран iPhone 8), масштабированная под ширину контейнера.
 * Внутри дети позиционируются в логических координатах (как в SpriteKit-сцене).
 */
export function KidsScaledStage({ children, className = "", maxWidth = 430, testId, onDown, onMove, onUp, bg }: KidsScaledStageProps) {
  const { ref, size } = useStageSize<HTMLDivElement>();
  const scale = size.w > 0 ? size.w / KL_W : 0.8;
  const toLogical = (e: React.PointerEvent<HTMLDivElement>): LogicalPoint => {
    const el = ref.current;
    if (!el) return { x: 0, y: 0 };
    const r = el.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * KL_W, y: ((e.clientY - r.top) / r.height) * KL_H };
  };
  return (
    <div
      ref={ref}
      data-testid={testId}
      className={`relative mx-auto w-full shrink-0 touch-none select-none overflow-hidden rounded-[28px] border border-black/10 shadow-2xl shadow-black/25 ${className}`}
      style={{ aspectRatio: `${KL_W} / ${KL_H}`, maxWidth, touchAction: "none", backgroundColor: bg }}
      onPointerDown={(e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
        onDown?.(toLogical(e), e);
      }}
      onPointerMove={(e) => onMove?.(toLogical(e), e)}
      onPointerUp={(e) => onUp?.(toLogical(e), e)}
      onPointerCancel={(e) => onUp?.(toLogical(e), e)}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      <div className="absolute left-0 top-0 origin-top-left" style={{ width: KL_W, height: KL_H, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}

/** CSS-анимации для игр (облака, вращение мельницы, появление). */
export const KIDS_CSS = `
@keyframes kids-pop { 0% { transform: scale(0.7); opacity: 0; } 70% { transform: scale(1.04); opacity: 1; } 100% { transform: scale(1); opacity: 1; } }
@keyframes kids-cloud { from { transform: translateX(-70px); } to { transform: translateX(450px); } }
@keyframes kids-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes kids-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
`;

export function KidsCss() {
  return <style>{KIDS_CSS}</style>;
}
