import Link from "next/link";
import { cn } from "@/lib/utils";

/** The `Anubhav.` wordmark, set in Hedvig, linking home. */
const Wordmark = ({ className }: { className?: string }) => (
  <Link
    href="/"
    aria-label="Anubhav Maurya, home"
    className={cn("font-display text-[1.75rem] leading-none tracking-[-0.01em] text-ink no-underline", className)}
  >
    Anubhav.
  </Link>
);

export default Wordmark;
