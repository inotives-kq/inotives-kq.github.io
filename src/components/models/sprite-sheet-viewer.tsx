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
}: {
  sheet: string;
  name: string;
  actions: SheetAction[];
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
      () => setFrame((f) => (f + 1) % 4),
      1000 / action.fps,
    );
    return () => window.clearInterval(id);
  }, [action, paused]);

  return (
    <div>
      <div className="grid items-center gap-4 sm:grid-cols-2">
        <div
          role="img"
          aria-label={`${name}, ${action.label} animation, frame ${frame + 1} of 4`}
          className="mx-auto aspect-square w-full max-w-80 rounded-lg border"
          style={{
            backgroundImage: `url(${sheet})`,
            backgroundSize: "400% 400%",
            backgroundPosition: `${(frame / 3) * 100}% ${(action.row / 3) * 100}%`,
            backgroundRepeat: "no-repeat",
            backgroundColor: "#2a2438",
          }}
        />
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element -- the sheet itself */}
          <img
            src={sheet}
            alt={`Full sprite sheet for ${name}: four rows of four frames`}
            width={640}
            height={640}
            className="mx-auto aspect-square w-full max-w-80 rounded-lg border bg-[#2a2438] object-contain"
          />
          <figcaption className="mt-2 text-center text-xs text-muted-foreground">
            The full sheet — one action per row, four frames each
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
