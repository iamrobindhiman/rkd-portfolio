import type { Metadata } from "next";
import { work } from "@/lib/work";
import WorkGrid from "@/components/work/WorkGrid";

export const metadata: Metadata = {
  title: "Work — Robin Dhiman",
  description:
    "Selected e-commerce engineering work by Robin Dhiman — Magento 2 storefronts at scale, Shopify builds, and open-source tooling.",
  alternates: { canonical: "https://devrob.in/work" },
};

export default function Work() {
  const items = [...work].sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <div className="rd-page">
      <div className="rd-wrap">
        <p className="rd-meta rd-meta--accent">{"// Work"}</p>
        <h1 className="rd-h1" style={{ fontSize: "clamp(40px, 6vw, 64px)" }}>Selected work.</h1>
        <p className="rd-row-tags" style={{ marginTop: 14 }}>
          <span style={{ color: "var(--accent)" }}>→ </span>production storefronts at scale — Magento 2, Shopify &amp; open source
        </p>

        <WorkGrid items={items} />
      </div>
    </div>
  );
}
