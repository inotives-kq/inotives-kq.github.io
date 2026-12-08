import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags, tagSlug } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// Custom pages are listed by hand; blog pages come from content/posts.
const customPages = ["/", "/about/", "/posts/", "/tags/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...customPages.map((p) => ({ url: `${site.url}${p}` })),
    ...getAllPosts().map((p) => ({ url: `${site.url}/posts/${p.slug}/`, lastModified: p.date })),
    ...getAllTags().map(({ tag }) => ({ url: `${site.url}/tags/${tagSlug(tag)}/` })),
  ];
}
