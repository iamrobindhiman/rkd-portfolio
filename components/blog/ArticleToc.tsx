"use client";

import { useEffect, useRef, useState } from "react";
import { Robin } from "@/components/sea/Robin";

type Heading = { id: string; text: string; sub: boolean };

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^\w]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ArticleToc() {
  const [items, setItems] = useState<Heading[]>([]);
  const [active, setActive] = useState("");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.getElementById("article-body");
    if (!root) return;
    const els = Array.from(root.querySelectorAll("h2, h3")) as HTMLElement[];
    const list: Heading[] = els
      .map((h) => {
        if (!h.id) h.id = slugify(h.textContent || "");
        return { id: h.id, text: h.textContent || "", sub: h.tagName === "H3" };
      })
      .filter((h) => h.text);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(list);
  }, []);

  // The robin swims down the rope as you read: its height is interpolated between the
  // two headings you are between, so it moves with the scroll rather than jumping.
  useEffect(() => {
    if (items.length < 2) return;
    const heads = items.map((it) => document.getElementById(it.id)).filter((h) => h !== null);
    const body = document.getElementById("article-body");
    let frame = 0;
    const place = () => {
      const root = nav.current;
      if (!root || !body) return;
      const line = window.innerHeight * 0.3;
      const tops = heads.map((h) => h.getBoundingClientRect().top - line);
      const end = body.getBoundingClientRect().bottom - window.innerHeight * 0.7;
      let i = -1;
      while (i + 1 < tops.length && tops[i + 1] <= 0) i++;
      setActive(i >= 0 ? items[i].id : "");
      const rows = Array.from(root.querySelectorAll("li")).map((li) => li.offsetTop + 14);
      const from = i < 0 ? body.getBoundingClientRect().top - line : tops[i];
      const to = i + 1 < tops.length ? tops[i + 1] : Math.max(end, 0);
      const k = Math.max(0, Math.min(1, -from / Math.max(1, to - from)));
      const y0 = i < 0 ? 0 : rows[i];
      const y1 = i + 1 < rows.length ? rows[i + 1] : rows[rows.length - 1] + 26;
      root.style.setProperty("--y", `${Math.round(y0 + (y1 - y0) * k)}px`);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  if (items.length < 2) return null;

  return (
    <nav ref={nav} className="toc" aria-label="On this page">
      <p>On this page</p>
      <div className="rope">
      <Robin gear className="swimmer-robin" />
      <ul>
        {items.map((it) => (
          <li key={it.id} className={it.sub ? "is-sub" : undefined}>
            <a
              href={"#" + it.id}
              aria-current={active === it.id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(it.id)?.scrollIntoView({ block: "start" });
                history.replaceState(null, "", "#" + it.id);
              }}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </nav>
  );
}
