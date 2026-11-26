"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const sections = [
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/library", label: "Library" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Sections">
      <ul className="flex flex-wrap items-baseline gap-x-6 gap-y-1 text-sm">
        {sections.map(({ href, label }) => {
          const current = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={
                  current
                    ? "text-foreground underline decoration-accent decoration-1 underline-offset-[6px]"
                    : "text-muted transition-colors hover:text-foreground"
                }
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
