import Link from "next/link";
import { site } from "@/lib/site";

// Night-sky masthead. The stars are fixed; nothing here moves.
export function SiteHeader() {
  return (
    <header className="relative overflow-hidden border-b bg-linear-to-b from-[#1c1430] to-background">
      <div aria-hidden className="pointer-events-none absolute inset-0 font-heading text-primary/70">
        <span className="absolute top-2 left-[44%] text-[13px]">✦</span>
        <span className="absolute bottom-2 left-[52%] text-[9px] text-primary/40">✦</span>
        <span className="absolute top-4 left-[60%] text-[11px] text-primary/50">✦</span>
      </div>
      <div className="relative mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5">
        <Link href="/" className="font-heading text-[1.75rem] leading-none font-bold text-foreground">
          kq&apos;s notes<span className="ml-1.5 text-primary">⚡︎</span>
        </Link>
        <nav className="-mx-2 flex items-center font-heading text-[1.05rem]">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2.5 py-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
