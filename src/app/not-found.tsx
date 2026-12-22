import Link from "next/link";
import RiseHeading from "@/components/motion/RiseHeading";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="container flex min-h-[70svh] flex-col justify-center py-[var(--space-3xl)]">
      <RiseHeading as="h1" className="max-w-[14ch] font-display text-display leading-[1.02] text-ink">
        This page doesn&apos;t exist.
      </RiseHeading>
      <p className="mt-[var(--space-md)] max-w-[36rem] text-lead text-ink-2">
        Error 404: the link may be broken, or the page may have moved. These two are a good place to start.
      </p>
      <div className="mt-[var(--space-xl)] flex flex-col gap-[var(--space-md)] sm:flex-row">
        <Link href="/" className="btn btn--primary">
          Back to home
        </Link>
        <Link href="/freelance" className="btn btn--ghost">
          See freelance work
        </Link>
      </div>
    </main>
  );
}
