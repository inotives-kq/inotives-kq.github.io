import { getSearchIndex } from "@/lib/posts";

export const dynamic = "force-static";

export function GET() {
  return Response.json(getSearchIndex());
}
