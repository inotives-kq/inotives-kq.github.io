import type { Metadata } from "next";
import { getAllPosts, getAllTags, getPostsPerDay } from "@/lib/posts";
import { dayKey } from "@/lib/format";
import { PostsExplorer } from "@/components/blog/posts-explorer";

export const metadata: Metadata = { title: "Posts" };

export default function PostsIndex() {
  return (
    <>
      <h1 className="mb-6 text-[2.75rem]">All posts</h1>
      {/* The heatmap ends on the build day: the site is rebuilt on every push. */}
      <PostsExplorer posts={getAllPosts()} tags={getAllTags()} perDay={getPostsPerDay()} today={dayKey(new Date())} />
    </>
  );
}
