"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/skills/", label: "Skills" },
  { href: "/mcp/", label: "MCP" },
  { href: "/tools/", label: "Tools" },
  { href: "/agents/", label: "Agents" },
  { href: "/learning/", label: "Learning" },
];

const isWithin = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

export function Nav() {
  const pathname = usePathname();
  const active = LINKS.filter(({ href }) => isWithin(pathname, href)).sort((a, b) => b.href.length - a.href.length)[0]?.href;
  return (
    <nav aria-label="Main" className="flex items-center gap-1">
      {LINKS.map(({ href, label }) => {
        const current = href === active;
        return (
          <Link
            key={href}
            href={href}
            aria-current={current ? "page" : undefined}
            className="inline-flex min-h-10 items-center whitespace-nowrap rounded-[0.6rem] px-3 font-medium text-muted transition-colors hover:bg-subtle hover:text-ink aria-[current=page]:bg-subtle aria-[current=page]:text-ink"
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
