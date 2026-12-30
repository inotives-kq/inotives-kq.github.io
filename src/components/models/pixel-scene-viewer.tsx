"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// True-pixel scenes are authored small (320×180) and shown with
// nearest-neighbour scaling only — never smoothed. The scale buttons
// change the display size in whole multiples of the native pixels.
export function PixelSceneViewer({ image, name }: { image: string; name: string }) {
  const [scale, setScale] = useState(4);
  return (
    <div>
      <div className="flex items-center justify-center overflow-hidden rounded-lg border bg-[#100e26] p-2">
        {/* eslint-disable-next-line @next/next/no-img-element -- native pixel scene, integer upscale */}
        <img
          src={image}
          alt={`${name}: pixel fireworks over a torii gate, slime in a party hat on the path`}
          width={320 * scale}
          height={180 * scale}
          className="h-auto max-w-full"
          style={{ imageRendering: "pixelated", width: 320 * scale }}
        />
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Pixel scale">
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
        <span className="text-sm text-muted-foreground">
          Native 320×180, nearest-neighbour — every pixel stays a square.
        </span>
      </div>
    </div>
  );
}
