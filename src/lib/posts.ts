import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { renderMarkdown } from "./markdown";
import { dayKey } from "./format";

// Blog posts live in content/posts as YYYY-MM-DD-<slug>.md.
// The date prefix gives the default publish date; the rest becomes the URL slug.
const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const FILENAME = /^(\d{4}-\d{2}-\d{2})-(.+)\.md$/;

export type PostMeta = {
  slug: string;
  title: string;
  date: string; // ISO 8601
  description: string;
  tags: string[];
  draft: boolean;
};

export type Post = PostMeta & { html: string };

function readMeta(file: string): PostMeta | null {
  const match = FILENAME.exec(file);
  if (!match) return null;
  const [, fileDate, slug] = match;
  const { data, content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));

  if (!data.title) throw new Error(`content/posts/${file}: missing "title" in frontmatter`);
  const date = new Date(data.date ?? fileDate);
  if (Number.isNaN(date.getTime())) throw new Error(`content/posts/${file}: invalid "date"`);

  return {
    slug,
    title: String(data.title),
    date: date.toISOString(),
    description: String(data.description ?? excerpt(content)),
    tags: ((data.tags ?? []) as unknown[]).map((t) => String(t).toLowerCase()),
    draft: Boolean(data.draft),
  };
}

function excerpt(markdown: string, max = 180) {
  const firstPara =
    markdown
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .find((p) => p && !p.startsWith("#")) ?? "";
  const plain = firstPara.replace(/[*_`>#]|\[(.*?)\]\(.*?\)/g, "$1").replace(/\s+/g, " ");
  return plain.length > max ? `${plain.slice(0, max).trimEnd()}…` : plain;
}

// Drafts are visible in `next dev` and left out of production builds.
const showDrafts = process.env.NODE_ENV !== "production";

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .map(readMeta)
    .filter((p): p is PostMeta => p !== null && (showDrafts || !p.draft))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  const file = fs.readdirSync(POSTS_DIR).find((f) => FILENAME.exec(f)?.[2] === slug);
  if (!file) return null;
  const meta = readMeta(file);
  if (!meta || (meta.draft && !showDrafts)) return null;
  const { content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
  return { ...meta, html: await renderMarkdown(content) };
}

export function getAllTags(): { tag: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of getAllPosts())
    for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export function getPostsByTag(tag: string) {
  return getAllPosts().filter((p) => p.tags.includes(tag));
}

export { tagSlug } from "./format";

// Real numbers for the profile page: published posts and words written
// (prose only; fenced code blocks are not counted).
export function getWritingStats() {
  const posts = getAllPosts().filter((p) => !p.draft);
  let words = 0;
  for (const file of fs.readdirSync(POSTS_DIR)) {
    const slug = FILENAME.exec(file)?.[2];
    if (!slug || !posts.some((p) => p.slug === slug)) continue;
    const { content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
    words += content.replace(/```[\s\S]*?```/g, "").split(/\s+/).filter((w) => /\w/.test(w)).length;
  }
  return { posts: posts.length, words };
}

// Posts per calendar day (site timezone), for the posting heatmap.
export function getPostsPerDay(): Record<string, number> {
  const days: Record<string, number> = {};
  for (const p of getAllPosts()) days[dayKey(p.date)] = (days[dayKey(p.date)] ?? 0) + 1;
  return days;
}

// Full-text search index, served as /search-index.json and fetched by the posts
// page on the first search. Plain text only: Markdown syntax and code are stripped.
export function getSearchIndex() {
  return getAllPosts().map((meta) => {
    const file = fs.readdirSync(POSTS_DIR).find((f) => FILENAME.exec(f)?.[2] === meta.slug)!;
    const { content } = matter(fs.readFileSync(path.join(POSTS_DIR, file), "utf8"));
    const text = content
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
      .replace(/<[^>]+>/g, " ")
      .replace(/[#>*_`~|-]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return { slug: meta.slug, text };
  });
}
