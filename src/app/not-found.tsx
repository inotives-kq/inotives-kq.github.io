import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="font-heading text-7xl text-primary">404</p>
      <p className="mt-3 text-muted-foreground">There&apos;s no page at this address. It may have moved, or the link has a typo.</p>
      <Link href="/" className={buttonVariants({ variant: "outline", className: "mt-6" })}>
        Back home
      </Link>
    </div>
  );
}
