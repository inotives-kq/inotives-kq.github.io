import { cn } from "@/lib/utils";

// Every Chinese character any talisman on the site uses. The layout loads the
// brush font for exactly these glyphs, so add new characters here.
export const TALISMAN_GLYPHS = "敕令急如律封";

/* Chinese-magic ornaments, all drawn in the site palette. Decorative only:
   every one is aria-hidden, and none of them carries content. */

// Crescent moon with a small constellation and an auspicious cloud (祥云).
export function MoonSky({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 64" aria-hidden className={cn("text-primary", className)}>
      <defs>
        <mask id="kq-crescent">
          <rect width="220" height="64" fill="white" />
          <circle cx="121" cy="24" r="15" fill="black" />
        </mask>
        <radialGradient id="kq-moonglow">
          <stop offset="0" stopColor="#b79cff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#b79cff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="112" cy="30" r="30" fill="url(#kq-moonglow)" />
      <circle cx="112" cy="30" r="15" fill="#efeafb" mask="url(#kq-crescent)" />
      {/* constellation */}
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.75">
        <line x1="22" y1="16" x2="44" y2="26" />
        <line x1="44" y1="26" x2="66" y2="12" />
        <line x1="66" y1="12" x2="80" y2="30" />
      </g>
      <g fill="currentColor">
        <Star x={22} y={16} r={2.4} />
        <Star x={44} y={26} r={1.6} />
        <Star x={66} y={12} r={3} />
        <Star x={80} y={30} r={1.6} />
        <Star x={160} y={14} r={2} />
        <Star x={196} y={36} r={1.4} />
      </g>
      {/* auspicious cloud drifting under the moon */}
      <g fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.75">
        <path d="M128 52 h38 a6 6 0 0 0 0 -12 a8 8 0 0 0 -14 -2 a6 6 0 0 0 -10 4" />
        <path d="M142 42 a3 3 0 1 1 3 3" />
        <path d="M166 52 h18" />
      </g>
    </svg>
  );
}

// Four-point sparkle star.
function Star({ x, y, r }: { x: number; y: number; r: number }) {
  const k = r * 0.3;
  return <path d={`M${x} ${y - r} L${x + k} ${y - k} L${x + r} ${y} L${x + k} ${y + k} L${x} ${y + r} L${x - k} ${y + k} L${x - r} ${y} L${x - k} ${y - k} Z`} />;
}

// Flying sword (飞剑) with a tassel, pointing right.
export function FlyingSword({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 30" aria-hidden className={className}>
      <defs>
        <linearGradient id="kq-blade" x1="0" x2="1">
          <stop offset="0" stopColor="#d9cff2" />
          <stop offset="1" stopColor="#b79cff" />
        </linearGradient>
      </defs>
      {/* tassel (剑穗) hanging from the pommel */}
      <g stroke="#7c5cd6" strokeWidth="1.4" fill="none" strokeLinecap="round">
        <path d="M12 12 C 8 16, 9 19, 10 21" />
        <path d="M10 23 v6 M8 23.5 l-1.5 5.5 M12 23.5 l1.5 5.5" />
      </g>
      <circle cx="10" cy="22" r="2" fill="#b79cff" />
      {/* pommel, grip, guard */}
      <circle cx="14" cy="12" r="3" fill="#7c5cd6" stroke="#b79cff" strokeWidth="1" />
      <rect x="17" y="9.5" width="24" height="5" rx="1.5" fill="#3a2a5c" />
      <path d="M21 9.5 l3 5 M26 9.5 l3 5 M31 9.5 l3 5 M36 9.5 l3 5" stroke="#7c5cd6" strokeWidth="1" />
      <path d="M41 12 C 43 5, 47 4, 49 7 C 47 9, 47 15, 49 17 C 47 20, 43 19, 41 12 Z" fill="#7c5cd6" stroke="#b79cff" strokeWidth="1" />
      {/* blade and fuller */}
      <path d="M49 9.5 L184 10.6 L197 12 L184 13.4 L49 14.5 Z" fill="url(#kq-blade)" />
      <path d="M54 12 H178" stroke="#efeafb" strokeWidth="0.8" strokeOpacity="0.8" />
    </svg>
  );
}

// A section divider: hairline, sword, hairline.
export function SwordDivider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex items-center gap-4", className)}>
      <span className="h-px flex-1 bg-border" />
      <FlyingSword className="w-60 shrink-0" />
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}

// Paper talisman (符箓): pale lavender paper, deep-purple brush ink, a seal at the foot.
// Defaults to the classic command 敕令 / 急急如律令 ("swiftly, as the law commands").
export function Talisman({
  heading = "敕令",
  text = "急急如律令",
  seal = "kq",
  className,
}: {
  heading?: string;
  text?: string;
  seal?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "talisman flex w-14 flex-col items-center rounded-[3px] px-1 pt-2 pb-2.5 font-brush text-[#2a1650]",
        className,
      )}
    >
      <span className="text-[0.95rem] leading-none text-[#7c5cd6]">{heading}</span>
      <span className="my-1.5 h-px w-8 bg-[#7c5cd6]/50" />
      <span className="text-[1.6rem] leading-[1.05] [writing-mode:vertical-rl]">{text}</span>
      <span className="mt-2 grid size-7 place-items-center rounded-[3px] border-2 border-[#7c5cd6] font-heading text-[0.7rem] leading-none text-[#7c5cd6]">
        {seal}
      </span>
    </div>
  );
}
