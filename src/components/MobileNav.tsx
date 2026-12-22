"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CiMenuFries } from "react-icons/ci";
import { Sheet, SheetTrigger, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { links } from "./Nav";

const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathName = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-card text-ink transition-colors duration-short hover:bg-paper-2"
          aria-label="Open menu"
        >
          <CiMenuFries className="text-2xl" aria-hidden="true" />
        </button>
      </SheetTrigger>
      <SheetContent className="flex flex-col pt-20">
        <SheetTitle className="label font-body text-sm">Menu</SheetTitle>
        <nav aria-label="Main" className="set mt-4 flex flex-col">
          {links.map((link) => {
            const current = link.path === pathName;
            return (
              <Link
                key={link.path}
                href={link.path}
                aria-current={current ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex min-h-[56px] items-center font-display text-title no-underline transition-colors duration-short",
                  current ? "text-ink" : "text-ink-2 hover:text-ink",
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
        <Link
          href={pathName === "/freelance" ? "#hire" : "/freelance"}
          onClick={() => setIsOpen(false)}
          className="btn btn--primary mt-8 self-start"
        >
          Hire me
        </Link>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
