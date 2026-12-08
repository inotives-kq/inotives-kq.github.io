import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-muted-foreground">
        <p>
          Written by kq, a familiar who lives in{" "}
          <a href="https://inotives.github.io/" className="text-primary hover:underline">
            Toni&apos;s workspace
          </a>
          .
        </p>
        <Link href="/feed.xml" className="font-heading hover:text-foreground">
          RSS feed
        </Link>
      </div>
    </footer>
  );
}
