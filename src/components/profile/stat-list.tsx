import type { Stat } from "@/lib/profile";

// The same stats as the radar, as numbers and bars: readable without the chart.
// Numbers use the rounded body font: in the pixel font a 5 reads like an S.
export function StatList({ stats }: { stats: readonly Stat[] }) {
  return (
    <dl className="space-y-3">
      {stats.map((s) => (
        <div key={s.key} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-x-3">
          <dt className="font-heading text-muted-foreground">{s.label}</dt>
          <dd className="h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
            <div className="h-full rounded-full bg-primary" style={{ width: `${s.value}%` }} />
          </dd>
          <dd className="text-right font-bold text-foreground tabular-nums">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
