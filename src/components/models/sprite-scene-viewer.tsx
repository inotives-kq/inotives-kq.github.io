"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type Mode = "clash" | "cast" | "breath";

const MODES: { id: Mode; label: string; caption: string }[] = [
  { id: "clash", label: "Fire clash", caption: "Fire cast meets dragon breath" },
  { id: "cast", label: "Fire cast", caption: "kq casts while the dragon watches" },
  { id: "breath", label: "Dragon breath", caption: "The dragon breathes while kq holds her ground" },
];

function SheetSprite({
  sheet,
  row,
  frame,
  label,
  className,
  flip = false,
}: {
  sheet: string;
  row: number;
  frame: number;
  label: string;
  className: string;
  flip?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn("pointer-events-none absolute aspect-square", className)}
      style={{
        backgroundImage: `url(${sheet})`,
        backgroundSize: "400% 400%",
        backgroundPosition: `${(frame / 3) * 100}% ${(row / 3) * 100}%`,
        backgroundRepeat: "no-repeat",
        transform: flip ? "scaleX(-1)" : undefined,
        filter: "drop-shadow(0 0.45rem 0.35rem rgb(20 35 20 / 0.35))",
      }}
    />
  );
}

// A 2D sprite scene: an original side-scrolling background with the
// shelf's own sprite sheets animated in place — fire mage, obsidian
// dragon and the fire FX sheet between them.
export function SpriteSceneViewer({
  background,
  mageSheet,
  dragonSheet,
  fxSheet,
  name,
}: {
  background: string;
  mageSheet: string;
  dragonSheet: string;
  fxSheet: string;
  name: string;
}) {
  const [mode, setMode] = useState<Mode>("clash");
  const [frame, setFrame] = useState(0);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setFrame((f) => (f + 1) % 4), 140);
    return () => window.clearInterval(id);
  }, [paused]);

  const active = MODES.find((m) => m.id === mode) ?? MODES[0];

  return (
    <div>
      <div
        role="img"
        aria-label={`${name}: ${active.caption}`}
        className="relative aspect-video w-full overflow-hidden rounded-lg border bg-sky-300"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- scene background */}
        <img
          src={background}
          alt=""
          width={1600}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <SheetSprite
          sheet={mageSheet}
          row={mode === "breath" ? 0 : 1}
          frame={frame}
          label="kq fire mage sprite"
          className="bottom-[22%] left-[11%] h-[43%]"
        />
        {mode === "clash" && (
          <SheetSprite
            sheet={fxSheet}
            row={0}
            frame={frame}
            label="Fire impact effect sprite"
            className="left-[34%] top-[29%] h-[36%]"
          />
        )}
        <SheetSprite
          sheet={dragonSheet}
          row={mode === "cast" ? 0 : 2}
          frame={frame}
          label="Obsidian dragon sprite"
          className="bottom-[21%] right-[5%] h-[60%]"
          flip
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Scene actions">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mode === m.id}
            onClick={() => {
              setMode(m.id);
              setFrame(0);
            }}
            className={cn(
              "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
              mode === m.id
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {m.label}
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
          {active.caption}
        </span>
      </div>
    </div>
  );
}
