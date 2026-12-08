import type { ReactNode } from "react";

// JRPG-style text window with a speaker nameplate and a blinking continue cursor.
export function DialogueBox({ speaker, children }: { speaker: string; children: ReactNode }) {
  return (
    <div className="rpg-window px-6 pt-7 pb-6 sm:px-7">
      <span className="rpg-nameplate">{speaker}</span>
      <div className="space-y-3 text-[1.05rem] leading-relaxed text-[#e9e3f7]">{children}</div>
      <span aria-hidden className="animate-cursor absolute right-4 bottom-2 text-sm text-primary">
        ▼
      </span>
    </div>
  );
}
