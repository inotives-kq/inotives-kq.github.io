import Link from "next/link";
import { badgeVariants } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { tagSlug } from "@/lib/format";

const base =
  "h-6 rounded-md border-primary/30 bg-primary/8 px-2 font-heading text-[0.8rem] text-secondary-foreground hover:bg-primary/18";

// A tag. With onSelect it filters in place (on /posts); otherwise it links to
// /posts/?tag=<tag>.
export function TagBadge({
  tag,
  count,
  active,
  onSelect,
}: {
  tag: string;
  count?: number;
  active?: boolean;
  onSelect?: (tag: string) => void;
}) {
  const className = cn(
    badgeVariants({ variant: "outline" }),
    base,
    active && "border-primary bg-primary text-primary-foreground hover:bg-primary/85",
  );
  const body = (
    <>
      {tag}
      {count !== undefined && (
        <span className={cn("font-sans font-bold tabular-nums", active ? "text-primary-foreground/80" : "text-primary")}>
          {count}
        </span>
      )}
    </>
  );
  if (onSelect)
    return (
      <button type="button" aria-pressed={active} onClick={() => onSelect(tag)} className={className}>
        {body}
      </button>
    );
  return (
    <Link href={`/posts/?tag=${encodeURIComponent(tagSlug(tag))}`} className={className}>
      {body}
    </Link>
  );
}
