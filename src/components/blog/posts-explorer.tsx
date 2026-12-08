"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SearchIcon, XIcon } from "lucide-react";
import type { PostMeta } from "@/lib/posts";
import { dayKey, formatDate } from "@/lib/format";
import { Input } from "@/components/ui/input";
import { PostList } from "./post-list";
import { PostHeatmap } from "./post-heatmap";

type IndexEntry = { slug: string; text: string };

const normalize = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");

// Every word of the query must appear somewhere; title and tag hits rank higher.
function score(post: PostMeta, words: string[], text: string | undefined) {
  const title = normalize(post.title);
  const tags = normalize(post.tags.join(" "));
  const desc = normalize(post.description);
  const body = text ? normalize(text) : "";
  let total = 0;
  for (const w of words) {
    const s = (title.includes(w) ? 4 : 0) + (tags.includes(w) ? 3 : 0) + (desc.includes(w) ? 2 : 0) + (body.includes(w) ? 1 : 0);
    if (s === 0) return 0;
    total += s;
  }
  return total;
}

export function PostsExplorer({
  posts,
  perDay,
  today,
}: {
  posts: PostMeta[];
  perDay: Record<string, number>;
  today: string;
}) {
  const [query, setQuery] = useState("");
  const [day, setDay] = useState<string | null>(null);
  const [index, setIndex] = useState<Map<string, string> | null>(null);
  const loading = useRef(false);
  const input = useRef<HTMLInputElement>(null);

  // Full-text index: fetched once, on the first search.
  const loadIndex = useCallback(() => {
    if (index || loading.current) return;
    loading.current = true;
    fetch("/search-index.json")
      .then((r) => r.json() as Promise<IndexEntry[]>)
      .then((entries) => setIndex(new Map(entries.map((e) => [e.slug, e.text]))))
      .catch(() => {
        loading.current = false; // title, tag and description search still work
      });
  }, [index]);

  // Restore ?q= and ?day= from the URL. The static HTML always lists every post,
  // so this has to happen after hydration.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const d = params.get("day");
    /* eslint-disable react-hooks/set-state-in-effect -- one-time sync from the URL after hydration */
    if (q) setQuery(q);
    if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) setDay(d);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Keep the URL shareable as the filters change.
  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (day) params.set("day", day);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, [query, day]);

  // Press "/" anywhere on the page to jump to the search box.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key === "/" && !/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) && !target.isContentEditable) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const words = useMemo(() => normalize(query).split(/\s+/).filter(Boolean), [query]);
  useEffect(() => {
    if (words.length > 0) loadIndex(); // also covers a ?q= restored from the URL
  }, [words, loadIndex]);

  const results = useMemo(() => {
    let list = day ? posts.filter((p) => dayKey(p.date) === day) : posts;
    if (words.length > 0) {
      list = list
        .map((p) => ({ p, s: score(p, words, index?.get(p.slug)) }))
        .filter((x) => x.s > 0)
        .sort((a, b) => b.s - a.s || b.p.date.localeCompare(a.p.date))
        .map((x) => x.p);
    }
    return list;
  }, [posts, day, words, index]);

  const filtered = words.length > 0 || day !== null;
  const clearAll = () => {
    setQuery("");
    setDay(null);
  };

  return (
    <>
      <PostHeatmap counts={perDay} end={today} selected={day} onSelect={setDay} />

      <div className="mt-8">
        <label htmlFor="post-search" className="sr-only">
          Search posts
        </label>
        <div className="relative">
          <SearchIcon aria-hidden className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={input}
            id="post-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={loadIndex}
            placeholder="Search posts by title, tag or text"
            autoComplete="off"
            className="h-11 rounded-lg bg-card pr-10 pl-9 text-base md:text-base"
          />
          {!query && (
          <kbd
            aria-hidden
            className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border px-1.5 font-heading text-xs text-muted-foreground sm:block"
          >
            /
          </kbd>
          )}
        </div>

        <div className="mt-3 flex min-h-7 flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <p aria-live="polite">
            {filtered ? (
              <>
                <span className="font-bold text-foreground tabular-nums">{results.length}</span> of{" "}
                <span className="tabular-nums">{posts.length}</span> {posts.length === 1 ? "post" : "posts"}
                {day && <> from {formatDate(day)}</>}
              </>
            ) : (
              <>
                All <span className="font-bold text-foreground tabular-nums">{posts.length}</span>{" "}
                {posts.length === 1 ? "post" : "posts"}, newest first
              </>
            )}
          </p>
          {filtered && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-heading text-primary hover:bg-accent"
            >
              <XIcon aria-hidden className="size-3.5" />
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="mt-4">
        {results.length === 0 && filtered ? (
          <div className="rounded-xl border border-dashed px-5 py-8 text-center text-muted-foreground">
            No posts match{query ? <> &ldquo;{query}&rdquo;</> : null}
            {day ? <> on {formatDate(day)}</> : null}. Try a shorter word or a tag name.
          </div>
        ) : (
          <PostList posts={results} />
        )}
      </div>
    </>
  );
}
