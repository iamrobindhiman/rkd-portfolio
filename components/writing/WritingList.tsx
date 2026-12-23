"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import FilterChips from "@/components/FilterChips";
import PageSea from "@/components/sea/PageSea";
import Shoal from "./Shoal";
import { writingChips, chipsFor, applyChip } from "@/lib/filters";
import { monthYear, shortDate } from "@/lib/date";

/** Pointing at a row makes its fish swim forward. */
function nudge(slug: string, on: boolean) {
  document.querySelector(`[data-fish="${slug}"]`)?.classList.toggle("is-near", on);
}

export default function WritingList({ posts }: { posts: PostMeta[] }) {
  const [chip, setChip] = useState("All");
  const shown = useMemo(() => applyChip(writingChips, posts, chip), [posts, chip]);
  const here = useMemo(() => new Set(shown.map((p) => p.slug)), [shown]);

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
        fish={false}
        art={<Shoal posts={posts} here={here} />}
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
                  <li key={p.slug} onPointerEnter={() => nudge(p.slug, true)} onPointerLeave={() => nudge(p.slug, false)}>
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
