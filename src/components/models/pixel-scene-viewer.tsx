"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

// True-pixel scenes are authored small (320×180) and shown with
// nearest-neighbour scaling only — never smoothed. Animation is real
// sprite frames: a 4×4 sheet of native frames stepped in place, the
// same way the sprite sheets on this shelf play. The scale buttons
// change the display size in whole multiples of the native pixels.
export function PixelSceneViewer({
  sheet,
  frames = 16,
  fps = 8,
  name,
}: {
  sheet: string;
  frames?: number;
  fps?: number;
  name: string;
}) {
  const [scale, setScale] = useState(4);
  const [frame, setFrame] = useState(6);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(
      () => setFrame((f) => (f + 1) % frames),
      Math.round(1000 / fps),
    );
    return () => window.clearInterval(id);
  }, [paused, frames, fps]);

  const col = frame % 4;
  const row = Math.floor(frame / 4);

  return (
    <div>
      <div className="flex items-center justify-center overflow-hidden rounded-lg border bg-[#100e26] p-2">
        <div
          role="img"
          aria-label={`${name}: animated pixel fireworks over a torii gate, slime in a party hat on the path`}
          className="max-w-full"
          style={{
            width: 320 * scale,
            aspectRatio: "320 / 180",
            backgroundImage: `url(${sheet})`,
            backgroundSize: "400% 400%",
            backgroundPosition: `${(col / 3) * 100}% ${(row / 3) * 100}%`,
            backgroundRepeat: "no-repeat",
            imageRendering: "pixelated",
          }}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Pixel scale and playback">
        {[1, 2, 3, 4].map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={scale === s}
            onClick={() => setScale(s)}
            className={cn(
              "rounded-md border px-3 py-1.5 font-heading text-sm transition-colors",
              scale === s
                ? "border-primary bg-primary text-primary-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {s}×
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
        <span className="text-sm text-muted-foreground">
          {frames} sprite frames at {fps} fps · native 320×180, nearest-neighbour — every pixel stays a square.
        </span>
      </div>
    </div>
  );
}
