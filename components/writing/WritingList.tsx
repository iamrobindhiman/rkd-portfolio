"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PostMeta } from "@/lib/posts";
import FilterChips from "@/components/FilterChips";
import PageSea from "@/components/sea/PageSea";
import { Fish } from "@/components/sea/paper";
import { writingChips, chipsFor, applyChip } from "@/lib/filters";
import { monthYear, shortDate } from "@/lib/date";

/** Fish colour follows the article's platform. */
function tone(p: PostMeta) {
  const has = (label: string) => writingChips.find((c) => c.label === label)?.match(p);
  return has("Shopify") ? "green" : has("WordPress") ? "pink" : has("Magento") ? "orange" : "gold";
}

// Where fish number i swims: loose diagonal rows, nudged so they never line up.
function spot(i: number) {
  const col = Math.floor(i / 4), row = i % 4;
  return { x: 14 + col * 84 + row * 20 + ((i * 37) % 17), y: 34 + row * 56 + ((i * 53) % 25) - (col % 2) * 12, s: 0.95 + ((i * 29) % 40) / 100 };
}

export default function WritingList({ posts }: { posts: PostMeta[] }) {
  const [chip, setChip] = useState("All");
  const [caught, setCaught] = useState<{ title: string; x: number; y: number } | null>(null);
  const router = useRouter();
  const [near, setNear] = useState<string | null>(null);
  const shown = applyChip(writingChips, posts, chip);
  const here = new Set(shown.map((p) => p.slug));

  const months: [string, PostMeta[]][] = [];
  for (const p of shown) {
    const m = monthYear(p.date);
    const last = months[months.length - 1];
    if (last?.[0] === m) last[1].push(p);
    else months.push([m, [p]]);
  }

  return (
    <>
      <PageSea
        className="sea--writing"
        art={
          <div className="shoal-box">
          {caught && <p className="catch" style={{ left: `${Math.max(20, Math.min(80, (caught.x + 26) / 6.4))}%`, top: `${caught.y / 2.7}%` }}>{caught.title}</p>}
          <svg className="shoal" viewBox="0 0 640 270" aria-hidden="true">
            {posts.map((p, i) => {
              const { x, y, s } = spot(i);
              return (
                <g
                  key={p.slug}
                  className={`swimmer tone-${tone(p)}${here.has(p.slug) ? "" : " is-gone"}${near === p.slug ? " is-near" : ""}`}
                  style={{ "--i": i } as CSSProperties}
                  onPointerEnter={(e) => e.pointerType !== "touch" && setCaught({ title: p.title, x, y })}
                  onPointerLeave={() => setCaught(null)}
                  onClick={() => router.push(`/blog/${p.slug}`)}
                >
                  <g className="shy" data-stay="1"><g transform={`translate(${x} ${y}) scale(${s.toFixed(2)})`}><rect x="-6" y="-19" width="66" height="38" fill="transparent" /><Fish /></g></g>
                </g>
              );
            })}
          </svg>
          </div>
        }
      >
        <h1>Writing</h1>
        <p>Every fish here is an article, so go on, catch one. {posts.length} so far, on Magento, performance, security and AI.</p>
      </PageSea>

      <section className="sand">
        <div className="wrap narrow">
          <FilterChips chips={chipsFor(writingChips, posts)} active={chip} onChange={setChip} ariaLabel="Filter articles by topic" showCount />
          <p className="sr" role="status">{shown.length} {shown.length === 1 ? "article" : "articles"} shown</p>
          {months.map(([m, list]) => (
            <section key={m} className="month">
              <h2>{m}</h2>
              <ul className="posts posts--full">
                {list.map((p) => (
                  <li key={p.slug} onPointerEnter={() => setNear(p.slug)} onPointerLeave={() => setNear(null)}>
                    <Link href={`/blog/${p.slug}`}>
                      <span>
                        <span className="t">{p.title}</span>
                        <span className="d">{p.description}</span>
                      </span>
                      <span className="when">{shortDate(p.date)}, {p.readTime}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
