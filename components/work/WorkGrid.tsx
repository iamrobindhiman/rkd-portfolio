"use client";

import { useState } from "react";
import type { WorkItem } from "@/lib/work";
import FilterChips from "@/components/FilterChips";
import PaperObject from "@/components/sea/PaperObject";
import { workChips, chipsFor, applyChip } from "@/lib/filters";

export function WorkEntry({ w, big = false }: { w: WorkItem; big?: boolean }) {
  return (
    <li data-play className={`job${big ? " job--big" : ""}`}>
      <div className="job-art"><PaperObject id={w.id} /></div>
      <div>
        <h3>{w.title}</h3>
        <p className="job-meta">{[w.category && w.category[0].toUpperCase() + w.category.slice(1), w.year].filter(Boolean).join(", ")}</p>
        <p>{w.blurb}</p>
        <p className="job-tags">Built with {w.tags.join(", ")}</p>
        {w.href && (
          <a className="more" href={w.href} target="_blank" rel="noopener">
            {w.href.includes("github.com") ? "See the code" : "Visit the site"}
            <span className="sr"> for {w.title} (opens in a new tab)</span>
          </a>
        )}
      </div>
    </li>
  );
}

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [chip, setChip] = useState("All");
  const shown = applyChip(workChips, items, chip);
  const big = shown.filter((w) => w.featured), rest = shown.filter((w) => !w.featured);

  return (
    <div className="wrap">
      <FilterChips chips={chipsFor(workChips, items)} active={chip} onChange={setChip} ariaLabel="Filter work by platform" showCount />
      <p className="sr" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      <h2 className="sr">Projects</h2>
      {big.length > 0 && <ul className="jobs jobs--big">{big.map((w) => <WorkEntry key={w.id} w={w} big />)}</ul>}
      {rest.length > 0 && <ul className="jobs">{rest.map((w) => <WorkEntry key={w.id} w={w} />)}</ul>}
    </div>
  );
}
