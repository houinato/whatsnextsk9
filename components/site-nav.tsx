"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/issues", label: "Issues" },
  { href: "/directory", label: "Directory" },
  { href: "/groups", label: "Local Groups" },
  { href: "/apprenticeships", label: "Apprenticeships" },
  { href: "/careers-quiz", label: "Careers quiz" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

function isCurrent(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();

  return (
    <nav className="site-nav" aria-label="Main">
      <ul>
        {links.map((link) => {
          const current = isCurrent(pathname, link.href);
          return (
            <li key={link.href}>
              <Link href={link.href} aria-current={current ? "page" : undefined}>
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
