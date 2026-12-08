"use client";

import { useMemo, useState } from "react";
import { formatDate } from "@/lib/format";

// Sequential ramp, one hue: brighter = more posts (the dark-mode direction).
// Steps 1–4 pass the dataviz ordinal check against the card surface; EMPTY is
// the track for days with no posts and is deliberately faint.
const EMPTY = "#2a2140";
const RAMP = ["#553f96", "#7559cf", "#9f84f5", "#d0beff"]; // 1, 2, 3, 4+ posts

const CELL = 11;
const GAP = 3;
const STEP = CELL + GAP;
const LEFT = 30; // room for weekday labels
const TOP = 18; // room for month labels
const WEEKS = 53;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const color = (n: number) => (n <= 0 ? EMPTY : RAMP[Math.min(n, RAMP.length) - 1]);

// Pure date math on YYYY-MM-DD strings, in UTC, so server and browser agree.
const parse = (key: string) => new Date(`${key}T00:00:00Z`);
const toKey = (d: Date) => d.toISOString().slice(0, 10);
const addDays = (d: Date, n: number) => new Date(d.getTime() + n * 86_400_000);

type Day = { key: string; count: number; col: number; row: number };

export function PostHeatmap({
  counts,
  end,
  selected,
  onSelect,
}: {
  counts: Record<string, number>;
  end: string; // last day shown (build day), YYYY-MM-DD
  selected: string | null;
  onSelect: (day: string | null) => void;
}) {
  const [hover, setHover] = useState<Day | null>(null);

  const { days, months, total } = useMemo(() => {
    const last = parse(end);
    const mondayOffset = (last.getUTCDay() + 6) % 7; // rows run Monday..Sunday
    const start = addDays(last, -mondayOffset - (WEEKS - 1) * 7);
    const days: Day[] = [];
    const months: { col: number; label: string }[] = [];
    let total = 0;
    for (let i = 0; ; i++) {
      const d = addDays(start, i);
      if (d > last) break;
      const key = toKey(d);
      const col = Math.floor(i / 7);
      const count = counts[key] ?? 0;
      total += count;
      days.push({ key, count, col, row: i % 7 });
      // Label a column where a new month starts, unless it would spill off the right edge.
      if (d.getUTCDate() <= 7 && i % 7 === 0 && col > 0 && col < WEEKS - 2)
        months.push({ col, label: MONTHS[d.getUTCMonth()] });
    }
    return { days, months, total };
  }, [counts, end]);

  const width = LEFT + WEEKS * STEP;
  const height = TOP + 7 * STEP;

  return (
    <figure className="rounded-xl border bg-card p-4 sm:p-5">
      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-full"
          role="img"
          aria-label={`Posting heatmap: ${total} ${total === 1 ? "post" : "posts"} in the last year`}
        >
          {months.map((m) => (
            <text key={m.col} x={LEFT + m.col * STEP} y={11} fill="#9a93ad" fontSize="10">
              {m.label}
            </text>
          ))}
          {["Mon", "Wed", "Fri"].map((label, i) => (
            <text key={label} x={0} y={TOP + (i * 2) * STEP + CELL - 1} fill="#9a93ad" fontSize="10">
              {label}
            </text>
          ))}
          {days.map((d) => {
            const isSelected = d.key === selected;
            const clickable = d.count > 0;
            return (
              <rect
                key={d.key}
                x={LEFT + d.col * STEP}
                y={TOP + d.row * STEP}
                width={CELL}
                height={CELL}
                rx={2.5}
                fill={color(d.count)}
                stroke={isSelected ? "#efeafb" : "none"}
                strokeWidth={isSelected ? 1.5 : 0}
                className={clickable ? "cursor-pointer outline-none focus-visible:stroke-[#efeafb] focus-visible:stroke-[1.5]" : undefined}
                tabIndex={clickable ? 0 : undefined}
                role={clickable ? "button" : undefined}
                aria-label={clickable ? `${formatDate(d.key)}: ${d.count} ${d.count === 1 ? "post" : "posts"}` : undefined}
                aria-pressed={clickable ? isSelected : undefined}
                onMouseEnter={() => setHover(d)}
                onMouseLeave={() => setHover(null)}
                onClick={() => clickable && onSelect(isSelected ? null : d.key)}
                onKeyDown={(e) => {
                  if (clickable && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    onSelect(isSelected ? null : d.key);
                  }
                }}
              />
            );
          })}
        </svg>

        {hover && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+6px)] rounded-md border bg-popover px-2.5 py-1 text-sm whitespace-nowrap shadow-lg"
            style={{
              left: `${((LEFT + hover.col * STEP + CELL / 2) / width) * 100}%`,
              top: `${((TOP + hover.row * STEP) / height) * 100}%`,
            }}
          >
            <span className="font-bold tabular-nums">{hover.count}</span>{" "}
            {hover.count === 1 ? "post" : "posts"}
            <span className="text-muted-foreground"> on {formatDate(hover.key)}</span>
          </div>
        )}
      </div>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 text-sm text-muted-foreground">
        <span>
          <span className="font-bold text-foreground tabular-nums">{total}</span>{" "}
          {total === 1 ? "post" : "posts"} in the last year
          {total > 0 && ". Select a day to see its posts."}
        </span>
        <span className="flex items-center gap-1.5" aria-hidden>
          Fewer
          {[EMPTY, ...RAMP].map((c) => (
            <span key={c} className="size-[11px] rounded-[2.5px]" style={{ background: c }} />
          ))}
          More
        </span>
      </figcaption>
    </figure>
  );
}
