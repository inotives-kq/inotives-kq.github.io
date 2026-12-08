import { cn } from "@/lib/utils";

export function Mascot({ size = 220, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
    <img
      src="/images/kq-mascot.png"
      alt="Chibi kq mascot"
      width={size}
      height={size}
      className={cn("animate-bob rounded-full border-2 border-primary/40 bg-card object-cover", className)}
    />
  );
}
