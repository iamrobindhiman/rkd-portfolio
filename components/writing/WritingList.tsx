"use client";

import { useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import FilterChips from "@/components/FilterChips";
import { writingChips, chipsFor, applyChip } from "@/lib/filters";

export default function WritingList({ posts }: { posts: PostMeta[] }) {
  const [chip, setChip] = useState("All");
  const chips = chipsFor(writingChips, posts);
  const filtered = applyChip(writingChips, posts, chip);

  return (
    <>
      <FilterChips chips={chips} active={chip} onChange={setChip} ariaLabel="Filter posts by topic" />

      <div className="rd-index">
        {filtered.length === 0 ? (
          <p className="rd-index-empty">No posts in this filter yet.</p>
        ) : (
          filtered.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rd-row">
              <div className="rd-row-date">
                {p.date}
                <span>{p.readTime}</span>
              </div>
              <div className="rd-row-main">
                <h2 className="rd-row-title">{p.title}</h2>
                <p className="rd-row-sub">{p.description}</p>
                <div className="rd-row-tags">{p.tags.join(" · ")}</div>
              </div>
              <span className="rd-row-arr" aria-hidden>↗</span>
            </Link>
          ))
        )}
      </div>
    </>
  );
}
