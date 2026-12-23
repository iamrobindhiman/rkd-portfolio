import type { Metadata } from "next";
import { work } from "@/lib/work";
import PageSea from "@/components/sea/PageSea";
import { Edge, Fan, Poly, Weed } from "@/components/sea/paper";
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
    <>
      <PageSea art={<Wreck />}>
        <h1>Work</h1>
        <p>Production storefronts at scale on Magento 2 and Shopify, plus open source. Each one gets its own paper keepsake.</p>
      </PageSea>
      <section className="sand"><WorkGrid items={items} /></section>
      <Edge from="sand" lip="sand2" to="abyss" />
    </>
  );
}

/** A folded paper boat, a while after it sank. */
function Wreck() {
  return (
    <svg className="wreck" viewBox="0 0 360 230" aria-hidden="true">
      <g transform="rotate(-11 180 160)">
        <Poly fill="w2" pts={[[182, 24], [120, 132], [182, 150]]} />
        <Poly fill="w1" pts={[[182, 24], [182, 150], [246, 132]]} />
        <Poly fill="c1" pts={[[24, 104], [182, 150], [170, 216], [84, 212]]} />
        <Poly fill="c5" pts={[[340, 104], [182, 150], [170, 216], [280, 212]]} />
        <Poly fill="c6" pts={[[24, 104], [120, 132], [182, 150], [96, 146]]} />
        <Poly fill="c0" pts={[[340, 104], [246, 132], [182, 150], [268, 146]]} />
      </g>
      <Fan x={62} y={226} r={34} /><Weed x={300} y={228} n={4} w={18} h={18} />
    </svg>
  );
}
