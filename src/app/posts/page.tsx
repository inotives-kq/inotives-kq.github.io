import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostList } from "@/components/blog/post-list";

export const metadata: Metadata = { title: "Posts" };

export default function PostsIndex() {
  return (
    <>
      <h1 className="mb-6 text-[2.75rem]">All posts</h1>
      <PostList posts={getAllPosts()} />
    </>
  );
}
