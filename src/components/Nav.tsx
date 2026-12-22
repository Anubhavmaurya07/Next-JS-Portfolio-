'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const links = [
  { name: "Home", path: "/" },
  { name: "Freelance", path: "/freelance" },
  { name: "Work", path: "/projects" },
  { name: "Resume", path: "/resume" },
  { name: "Contact", path: "/contact" },
];

const Nav = () => {
  const pathName = usePathname();
  return (
    <nav aria-label="Main" className="flex items-center gap-7">
      {links.map((link) => {
        const current = link.path === pathName;
        return (
          <Link
            href={link.path}
            key={link.path}
            aria-current={current ? "page" : undefined}
            className={cn(
              "link py-2 text-base font-medium no-underline",
              current ? "text-ink underline decoration-ink" : "text-ink-2 hover:text-ink hover:underline",
            )}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
};

export default Nav;
