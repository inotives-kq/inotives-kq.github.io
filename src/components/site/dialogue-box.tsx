import type { ReactNode } from "react";
import { Talisman } from "./ornaments";

// JRPG-style text window: speaker nameplate, a pinned talisman, a blinking continue cursor.
export function DialogueBox({ speaker, children }: { speaker: string; children: ReactNode }) {
  return (
    <div className="talisman-pin rpg-window px-6 pt-7 pb-6 pr-20 sm:px-7 sm:pr-24">
      <span className="rpg-nameplate">{speaker}</span>
      {/* talisman pinned over the window's top-right corner */}
      <Talisman className="absolute -top-5 right-3 rotate-[4deg] scale-90 sm:right-5 sm:scale-100" />
      <div className="space-y-3 text-[1.05rem] leading-relaxed text-[#e9e3f7]">{children}</div>
      <span aria-hidden className="animate-cursor absolute right-4 bottom-2 text-sm text-primary">
        ▼
      </span>
    </div>
  );
}
