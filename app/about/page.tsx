import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { YEARS } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import Image from "next/image";
import DiveLog from "@/components/sea/DiveLog";
import { Robin } from "@/components/sea/Robin";
import PageSea from "@/components/sea/PageSea";
import { Edge } from "@/components/sea/paper";

export const metadata: Metadata = pageMeta(
  "/about",
  "About Robin Dhiman, Magento 2 and Hyvä developer",
  `Adobe Commerce certified e-commerce architect with ${YEARS} years building online stores, now Tech Lead at FAB Web Studio and author of open-source Magento modules.`,
);

export default function About() {
  return (
    <>
      <PageSea
        className="sea--about"
        art={
          <div className="frame-wrap" data-play>
          <Robin gear className="peeker" />
          <div data-tilt>
          <Image
            className="portrait"
            src="/robin-about.jpg"
            alt="Robin Dhiman snorkelling off the coast of Sri Lanka"
            width={1200}
            height={1200}
            priority
            sizes="(max-width: 700px) 70vw, 380px"
          />
          </div>
          </div>
        }
      >
        <h1>I&rsquo;m Robin Dhiman.</h1>
        <p>Off the clock, you&rsquo;ll find me underwater somewhere warm.</p>
      </PageSea>

      <section className="sand">
        <div className="wrap narrow bio">
          <p>
            I&rsquo;m an e-commerce architect with <strong>{YEARS} years</strong> building storefronts that hold up under real
            traffic. Adobe Commerce certified, Tech Lead at FAB Web Studio. I own technical delivery and lead a small team
            across front- and back-end.
          </p>
          <p>
            My work lives in Magento&nbsp;2 / Adobe Commerce, Hyvä and headless / PWA, with Shopify private apps and Laravel
            systems when the job calls for it. Multi-store builds, B2B catalogs at scale, ERP and payment integrations: the
            parts that break at 2&nbsp;a.m.
          </p>
          <p>
            Lately I&rsquo;m pointed at a new problem: making catalogs <strong>legible to AI shopping agents</strong>.
            That&rsquo;s where my open-source <a href="https://github.com/iamrobindhiman/magento2-module-llms-txt" target="_blank" rel="noopener">RKD&nbsp;LlmsTxt module</a> came from.
          </p>
        </div>
      </section>

      <Edge from="sand" lip="sand2" to="deep" />
      <section className="deep">
        <div className="wrap narrow">
          <h2>My dive log</h2>
          <DiveLog />
        </div>
      </section>
      <Edge from="deep" lip="deep2" to="abyss" />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ProfilePage",
          "@id": "https://devrob.in/about#webpage",
          url: "https://devrob.in/about",
          mainEntity: { "@id": "https://devrob.in/#person" },
        }}
      />
    </>
  );
}
