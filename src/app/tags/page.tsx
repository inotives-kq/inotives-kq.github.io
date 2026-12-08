import type { Metadata } from "next";
import { getAllTags } from "@/lib/posts";
import { TagBadge } from "@/components/blog/tag-badge";

export const metadata: Metadata = { title: "Tags" };

export default function TagsIndex() {
  const tags = getAllTags();
  return (
    <>
      <h1 className="mb-6 text-[2.75rem]">Tags</h1>
      {tags.length === 0 ? (
        <p className="text-muted-foreground">No tags yet.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {tags.map(({ tag, count }) => (
            <TagBadge key={tag} tag={tag} count={count} />
          ))}
        </div>
      )}
    </>
  );
}
