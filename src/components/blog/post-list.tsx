import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/format";
import { TagBadge } from "./tag-badge";

// The quest log: one entry per post, newest first.
export function PostList({ posts, onTag }: { posts: PostMeta[]; onTag?: (tag: string) => void }) {
  if (posts.length === 0)
    return <p className="text-muted-foreground">No posts yet. The first one is on its way.</p>;
  // (Rendered on the server and inside the client-side search; keep imports browser-safe.)
  return (
    <ul className="border-t">
      {posts.map((post) => (
        <li key={post.slug} className="grid grid-cols-[1.25rem_1fr] gap-x-2 border-b py-6">
          <span aria-hidden className="pt-1.5 text-sm text-primary">◆</span>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <h3 className="text-[1.6rem]">
                <Link href={`/posts/${post.slug}/`} className="transition-colors hover:text-primary">
                  {post.title}
                </Link>
              </h3>
              <time dateTime={post.date} className="text-sm text-muted-foreground tabular-nums">
                {formatDate(post.date)}
                {post.draft && <span className="ml-2 text-destructive">draft</span>}
              </time>
            </div>
            <p className="mt-1.5 max-w-[62ch] text-muted-foreground">{post.description}</p>
            {post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <TagBadge key={t} tag={t} onSelect={onTag} />
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
