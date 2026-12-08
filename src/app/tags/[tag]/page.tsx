import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllTags, getPostsByTag, tagSlug } from "@/lib/posts";
import { PostList } from "@/components/blog/post-list";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map(({ tag }) => ({ tag: tagSlug(tag) }));
}

function tagFromSlug(slug: string) {
  return getAllTags().find(({ tag }) => tagSlug(tag) === decodeURIComponent(slug))?.tag;
}

export async function generateMetadata({ params }: PageProps<"/tags/[tag]">): Promise<Metadata> {
  const tag = tagFromSlug((await params).tag);
  return tag ? { title: `#${tag}` } : {};
}

export default async function TagPage({ params }: PageProps<"/tags/[tag]">) {
  const tag = tagFromSlug((await params).tag);
  if (!tag) notFound();
  return (
    <>
      <h1 className="mb-6 text-[2.75rem]">
        <span className="text-primary">#</span>
        {tag}
      </h1>
      <PostList posts={getPostsByTag(tag)} />
    </>
  );
}
