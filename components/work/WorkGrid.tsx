"use client";

import { useState } from "react";
import type { WorkItem } from "@/lib/work";
import FilterChips from "@/components/FilterChips";
import { workChips, chipsFor, applyChip } from "@/lib/filters";

export default function WorkGrid({ items }: { items: WorkItem[] }) {
  const [chip, setChip] = useState("All");
  const chips = chipsFor(workChips, items);
  const filtered = applyChip(workChips, items, chip);

  return (
    <>
      <FilterChips chips={chips} active={chip} onChange={setChip} ariaLabel="Filter work by platform" />

      <div className="rd-work-grid">
        {filtered.map((w) => {
          const inner = (
            <>
              {w.href && <span className="rd-arr" aria-hidden>↗</span>}
              <div>
                <p className="rd-meta">{[w.category, w.year].filter(Boolean).join(" · ")}</p>
                <h2 className="rd-h3">{w.title}</h2>
                <p className="rd-sub">{w.blurb}</p>
              </div>
              <div className="rd-row-tags" style={{ marginTop: 16 }}>{w.tags.join(" · ")}</div>
            </>
          );
          return w.href ? (
            <a
              key={w.id}
              href={w.href}
              target={w.external ? "_blank" : undefined}
              rel={w.external ? "noopener" : undefined}
              className="rd-tile rd-card"
            >
              {inner}
            </a>
          ) : (
            <div key={w.id} className="rd-tile rd-card">{inner}</div>
          );
        })}
      </div>
    </>
  );
}
