import Link from "next/link";
import { site } from "@/lib/site";
import { MoonSky } from "./ornaments";

// Night-sky masthead: crescent moon, a small constellation, an auspicious cloud.
export function SiteHeader() {
  return (
    <header className="relative overflow-hidden border-b bg-linear-to-b from-[#1c1430] to-background">
      <MoonSky className="pointer-events-none absolute top-0 left-1/2 hidden h-16 -translate-x-[62%] opacity-90 sm:block" />
      <div className="relative mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-5">
        <Link href="/" className="flex items-center gap-2.5 font-heading text-[1.75rem] leading-none font-bold text-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG logo */}
          <img src="/images/kq-logo.svg" alt="" width={40} height={40} className="size-10" />
          kq&apos;s notes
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
