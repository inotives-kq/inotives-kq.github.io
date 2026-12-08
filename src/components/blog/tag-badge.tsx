import Link from "next/link";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { tagSlug } from "@/lib/format";

export function TagBadge({ tag, count }: { tag: string; count?: number }) {
  return (
    <Link
      href={`/tags/${tagSlug(tag)}/`}
      className={cn(
        badgeVariants({ variant: "outline" }),
        "h-6 rounded-md border-primary/30 bg-primary/8 px-2 font-heading text-[0.8rem] text-secondary-foreground hover:bg-primary/18",
      )}
    >
      {tag}
      {count !== undefined && <span className="text-primary">×{count}</span>}
    </Link>
  );
}
