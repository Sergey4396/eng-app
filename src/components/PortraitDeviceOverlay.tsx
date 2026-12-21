/**
 * Подсказка для телефонов в альбомной ориентации: сцены «English Poems» вертикальные,
 * поэтому на тач-устройствах в ландшафте просим повернуть телефон.
 */
export default function PortraitDeviceOverlay() {
  return (
    <div className="fixed inset-0 z-[60] hidden flex-col items-center justify-center gap-4 bg-background px-8 text-center text-foreground [@media(orientation:landscape)_and_(pointer:coarse)]:flex">
      <div
        aria-hidden="true"
        className="poem-rotate-hint flex h-20 w-12 items-center justify-center rounded-2xl border-2 border-foreground/60"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-foreground/60" />
      </div>
      <p className="text-base font-medium">Поверните телефон вертикально</p>
      <p className="max-w-xs text-sm leading-relaxed text-foreground/55">
        Стихи English Poems задуманы как вертикальные сцены — поверните устройство, и стих
        откроется целиком.
      </p>
    </div>
  );
}
