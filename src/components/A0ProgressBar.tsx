import type { ChecklistCounts } from "@/lib/checklist";

export default function A0ProgressBar({
  counts,
  className = "",
}: {
  counts: ChecklistCounts;
  className?: string;
}) {
  const percent = (value: number) =>
    counts.total > 0 ? `${(value / counts.total) * 100}%` : "0%";

  return (
    <div
      className={`flex h-2 w-full overflow-hidden rounded-full bg-foreground/10 ${className}`}
      role="img"
      aria-label={`Знаю твёрдо: ${counts.solid}, знаю нетвёрдо: ${counts.soft}, не знаю: ${counts.unknown} из ${counts.total}`}
    >
      <span className="h-full bg-emerald-500 transition-all" style={{ width: percent(counts.solid) }} />
      <span className="h-full bg-amber-400 transition-all" style={{ width: percent(counts.soft) }} />
      <span className="h-full bg-rose-400 transition-all" style={{ width: percent(counts.unknown) }} />
    </div>
  );
}
