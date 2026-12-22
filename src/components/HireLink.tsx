"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** The header's "Hire me": on /freelance it jumps to the final ask, everywhere else it opens /freelance. */
export default function HireLink({ className }: { className?: string }) {
  const onFreelance = usePathname() === "/freelance";
  return (
    <Link href={onFreelance ? "#hire" : "/freelance"} className={className}>
      Hire me
    </Link>
  );
}
