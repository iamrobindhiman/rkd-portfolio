"use client";

import { useState } from "react";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import FilterChips from "@/components/FilterChips";
import { writingChips, chipsFor, applyChip } from "@/lib/filters";
import { shortDate } from "@/lib/date";

export default function LatestWriting({ posts }: { posts: PostMeta[] }) {
  const [chip, setChip] = useState("All");
  const shown = applyChip(writingChips, posts, chip).slice(0, 5);
  return (
    <div className="wrap sand-in">
      <div>
        <h2>Latest writing</h2>
        <ul className="posts">
          {shown.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}`}>
                <span className="t">{p.title}</span>
                <span className="when">{shortDate(p.date)}, {p.readTime}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="more" href="/blog">See all {posts.length} articles</Link>
      </div>
      <div className="topics">
        <h2>Pick a topic</h2>
        <FilterChips chips={chipsFor(writingChips, posts)} active={chip} onChange={setChip} ariaLabel="Filter articles by topic" />
      </div>
    </div>
  );
}
