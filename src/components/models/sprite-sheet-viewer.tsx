"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type SheetAction = { label: string; row: number; fps: number };

// Sprites tab stage: the sheet itself, not a scene. One cell animates
// large on a checkerboard (so transparency reads honestly), the full
// 4 × 4 sheet sits beside it, and the action buttons switch rows.
export function SpriteSheetViewer({
  sheet,
  name,
  actions,
  cols = 4,
  rows = 4,
  pixelated = false,
}: {
  sheet: string;
  name: string;
  actions: SheetAction[];
  cols?: number;
  rows?: number;
  pixelated?: boolean;
}) {
  const [action, setAction] = useState(actions[0]);
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setFrame((f) => (f + 1) % cols),
      1000 / action.fps,
    );
    return () => window.clearInterval(id);
  }, [action, paused, cols]);

  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <div
          role="img"
          aria-label={`${name}, ${action.label} animation, frame ${frame + 1} of ${cols}`}
          className="mx-auto aspect-square w-full max-w-80 rounded-lg border"
          style={{
            backgroundImage: `url(${sheet})`,
            backgroundSize: `${cols * 100}% ${rows * 100}%`,
            backgroundPosition: `${cols > 1 ? (frame / (cols - 1)) * 100 : 0}% ${rows > 1 ? (action.row / (rows - 1)) * 100 : 0}%`,
            backgroundRepeat: "no-repeat",
            backgroundColor: "#2a2438",
            imageRendering: pixelated ? "pixelated" : undefined,
          }}
        />
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element -- the sheet itself */}
          <img
            src={sheet}
            alt={`Full sprite sheet for ${name}: ${rows} row${rows === 1 ? "" : "s"} of ${cols} frames`}
            width={640}
            height={Math.round((640 * rows) / cols)}
            className="mx-auto w-full max-w-80 rounded-lg border bg-[#2a2438] object-contain"
            style={{ aspectRatio: `${cols} / ${rows}`, imageRendering: pixelated ? "pixelated" : undefined }}
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            The full sheet — one action per row, {cols} frames each
          </figcaption>
        </figure>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Sprite actions">
        {actions.map((a) => (
          <button
            key={a.label}
            type="button"
            aria-pressed={action.label === a.label}
            onClick={() => {
              setAction(a);
              setFrame(0);
            }}
            className={cn(
              "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
              action.label === a.label
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {a.label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((p) => !p)}
          className="rounded-md border px-3 py-1.5 font-heading text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
        >
          {paused ? "Play" : "Pause"}
        </button>
        <span className="text-sm text-muted-foreground" aria-live="polite">
          {action.label} · {action.fps} fps
        </span>
      </div>
    </div>
  );
}
