import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionHeadProps = {
  title: ReactNode;
  lead?: ReactNode;
  className?: string;
  /** Rise in with the surrounding <Reveal>. */
  reveal?: boolean;
};

/** A /freelance section's head: the title at --text-section, one lead line under it. */
export default function SectionHead({ title, lead, className, reveal }: SectionHeadProps) {
  return (
    <div data-reveal={reveal || undefined} className={cn("mb-[var(--space-2xl)] max-w-[44rem]", className)}>
      <h2 className="font-display text-section leading-[1.05] text-ink">{title}</h2>
      {lead ? <p className="mt-[var(--space-md)] text-lead text-ink-2">{lead}</p> : null}
    </div>
  );
}
