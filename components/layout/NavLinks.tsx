"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Poly } from "@/components/sea/paper";

const links = [["/blog", "Writing"], ["/work", "Work"], ["/services", "Services"], ["/about", "About"]];

/**
 * The menu, and the paper boat on the waterline below it. The boat is moored under the page you
 * are on (the wordmark on the home page), sails to the link you point at, and sails back. With
 * nowhere to moor it waits under the water.
 */
export default function NavLinks() {
  const path = usePathname();
  const nav = useRef<HTMLElement>(null);
  const boat = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const menu = nav.current!, b = boat.current!, top = b.closest("header")!;
    const brand = top.querySelector<HTMLElement>(".brand")!;
    // On phones the wordmark is on the row above, away from the water.
    const mooring = () => menu.querySelector<HTMLElement>("[aria-current]")
      ?? (path === "/" && brand.offsetTop + brand.offsetHeight > menu.offsetTop ? brand : null);
    let at: HTMLElement | null = null, home = 0;

    const sail = (to: HTMLElement | null, jump = false) => {
      clearTimeout(home);
      at = to;
      if (!to) return b.classList.remove("is-up");
      const r = to.getBoundingClientRect();
      const x = r.left - top.getBoundingClientRect().left + r.width / 2;
      const from = b.getBoundingClientRect(), by = x - (from.left - top.getBoundingClientRect().left + from.width / 2);
      const still = jump || !b.classList.contains("is-up");
      b.style.transitionDuration = still ? "0s" : `${Math.min(900, 380 + Math.abs(by) * 0.9)}ms`;
      b.style.transform = `translateX(${x}px)`;
      b.classList.add("is-up");
      if (!still && Math.abs(by) > 4) {
        const hull = b.firstElementChild!;
        hull.classList.remove("to-left", "to-right");
        void hull.getBoundingClientRect(); // restart the lean
        hull.classList.add(by < 0 ? "to-left" : "to-right");
      }
    };
    const link = (e: Event) => (e.target as Element).closest<HTMLElement>("nav a");
    const over = (e: PointerEvent) => { const a = link(e); if (a && a !== at && e.pointerType === "mouse") sail(a); };
    const focus = (e: FocusEvent) => { const a = link(e); if (a?.matches(":focus-visible")) sail(a); };
    const back = () => { clearTimeout(home); home = window.setTimeout(() => sail(mooring()), 260); };

    sail(mooring());
    const resized = new ResizeObserver(() => sail(mooring(), true));
    resized.observe(top);
    resized.observe(menu);
    menu.addEventListener("pointerover", over);
    menu.addEventListener("pointerleave", back);
    menu.addEventListener("focusin", focus);
    menu.addEventListener("focusout", back);
    return () => {
      clearTimeout(home);
      resized.disconnect();
      menu.removeEventListener("pointerover", over);
      menu.removeEventListener("pointerleave", back);
      menu.removeEventListener("focusin", focus);
      menu.removeEventListener("focusout", back);
    };
  }, [path]);

  return (
    <>
      <nav aria-label="Primary" ref={nav}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}><span>{label}</span></Link>
        ))}
      </nav>
      <span className="ferry" ref={boat} aria-hidden="true">
        <span>
          <svg viewBox="0 0 44 27" focusable="false">
            <Poly fill="b1" pts={[[22, 0], [22, 21], [10, 16]]} />
            <Poly fill="b2" pts={[[22, 0], [34, 16], [22, 21]]} />
            <Poly fill="c1" pts={[[0, 10], [22, 20], [22, 27], [8, 27]]} />
            <Poly fill="c6" pts={[[44, 10], [36, 27], [22, 27], [22, 20]]} />
          </svg>
        </span>
      </span>
    </>
  );
}
