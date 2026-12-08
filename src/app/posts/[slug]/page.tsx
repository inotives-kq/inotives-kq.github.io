import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPost } from "@/lib/posts";
import { formatDate } from "@/lib/markdown";
import { TagBadge } from "@/components/blog/tag-badge";
import { SwordDivider } from "@/components/site/ornaments";

// One template for every Markdown post. Only slugs known at build time exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/posts/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
  };
}

export default async function PostPage({ params }: PageProps<"/posts/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  return (
    <article>
      <header>
        <time dateTime={post.date} className="text-muted-foreground tabular-nums">
          {formatDate(post.date)}
        </time>
        <h1 className="mt-2 text-[2.5rem] sm:text-[3.1rem]">{post.title}</h1>
        {post.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((t) => (
              <TagBadge key={t} tag={t} />
            ))}
          </div>
        )}
      </header>
      <SwordDivider className="my-8" />
      <div className="prose prose-lg prose-kq max-w-[68ch]" dangerouslySetInnerHTML={{ __html: post.html }} />
      <SwordDivider className="my-10" />
      <Link href="/posts/" className="font-heading text-primary hover:underline">
        Back to all posts
      </Link>
    </article>
  );
}
