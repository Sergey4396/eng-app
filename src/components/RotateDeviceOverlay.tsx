"use client";

/**
 * Подсказка для телефонов в портретной ориентации: сцены «Стихов ABC» горизонтальные,
 * поэтому на тач-устройствах в портрете просим повернуть телефон.
 */
export default function RotateDeviceOverlay() {
  return (
    <div className="fixed inset-0 z-50 hidden flex-col items-center justify-center gap-4 bg-background px-8 text-center text-foreground [@media(orientation:portrait)_and_(pointer:coarse)]:flex">
      <div
        aria-hidden="true"
        className="poem-rotate-hint flex h-20 w-12 items-center justify-center rounded-2xl border-2 border-foreground/60"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
      </div>
      <p className="text-base font-medium">Поверните телефон горизонтально</p>
      <p className="max-w-xs text-sm leading-relaxed text-foreground/55">
        Стихи ABC задуманы как горизонтальные сцены — поверните устройство, и стих
        откроется целиком.
      </p>
    </div>
  );
}
