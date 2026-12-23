"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Robin } from "@/components/sea/Robin";
import ThemeToggle from "@/components/ThemeToggle";
import SearchTrigger from "@/components/search/SearchTrigger";

const links = [["/blog", "Writing"], ["/work", "Work"], ["/services", "Services"], ["/about", "About"]];

export default function Nav() {
  const path = usePathname();
  return (
    <header className="top">
      <div className="wrap bar">
        <Link href="/" className="brand" aria-label="Robin Dhiman, home">
          <Robin className="brand-mark" />
          Robin Dhiman
        </Link>
        <nav aria-label="Primary">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}>{label}</Link>
          ))}
        </nav>
        <div className="tools">
          <SearchTrigger />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
