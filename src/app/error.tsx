"use client";

import { useEffect } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="container flex min-h-[70svh] flex-col justify-center py-[var(--space-3xl)]">
      <h1 className="max-w-[16ch] font-display text-display leading-[1.02] text-ink">Something went wrong.</h1>
      <p className="mt-[var(--space-md)] max-w-[36rem] text-lead text-ink-2">
        This page failed to load. Try again, and if it keeps happening,{" "}
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="link text-ink">
          tell me on WhatsApp
        </a>
        .
      </p>
      <div className="mt-[var(--space-xl)] flex flex-col gap-[var(--space-md)] sm:flex-row">
        <button type="button" onClick={reset} className="btn btn--primary">
          Try again
        </button>
        <Link href="/" className="btn btn--ghost">
          Back to home
        </Link>
      </div>
    </main>
  );
}
