import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import PageSea from "@/components/sea/PageSea";
import PaperObject from "@/components/sea/PaperObject";
import { servicePages } from "@/lib/servicePages";
import Descent from "@/components/sea/Descent";
import { Edge } from "@/components/sea/paper";
import {
  services,
  SERVICES_TAGLINE,
  SERVICES_INTRO,
  SERVICES_HOW,
  SERVICES_EMAIL_HREF,
} from "@/lib/services";

export const metadata: Metadata = pageMeta(
  "/services",
  "Hire a Magento 2, Hyvä and e-commerce developer | Robin Dhiman",
  "Magento 2 and Hyvä development, performance audits, AI search visibility and contract engineering, plus Shopify, WooCommerce and Laravel builds. Remote, worldwide.",
);

const MORE: Record<string, string[]> = {
  "magento-hyva": ["magento-2-development", "hyva-development"],
  performance: ["magento-performance-audit"],
};

export default function Services() {
  return (
    <>
      <PageSea className="sea--services" art={<Descent />}>
        <h1>{SERVICES_TAGLINE}</h1>
        <p>{SERVICES_INTRO}</p>
      </PageSea>

      <section className="sand">
        <div className="wrap narrow">
          <h2>What I can help with</h2>
          <ul className="gearlist">
            {services.map((s) => (
              <li key={s.id} data-play>
                <PaperObject id={s.id} />
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.blurb}</p>
                  {MORE[s.id] && (
                    <p className="more-on">
                      {servicePages.filter((p) => MORE[s.id].includes(p.slug)).map((p) => <Link key={p.slug} className="more" href={`/services/${p.slug}`}>{p.name}</Link>)}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Edge from="sand" lip="sand2" to="deep" />
      <section className="deep">
        <div className="wrap narrow how">
          <h2>How I work</h2>
          <p>{SERVICES_HOW}</p>
          <p>
            <a className="mail" href={SERVICES_EMAIL_HREF}>Email me about your store</a>
          </p>
          <p>
            Want more context first? Look through my <Link href="/work">work</Link> or my <Link href="/blog">writing</Link>.
          </p>
        </div>
      </section>
      <Edge from="deep" lip="deep2" to="abyss" />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id": "https://devrob.in/services#webpage",
              url: "https://devrob.in/services",
              name: "Services by Robin Dhiman",
              isPartOf: { "@id": "https://devrob.in/#website" },
              about: { "@id": "https://devrob.in/#person" },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: "https://devrob.in" },
                { "@type": "ListItem", position: 2, name: "Services", item: "https://devrob.in/services" },
              ],
            },
            {
              "@type": "Person",
              "@id": "https://devrob.in/#person",
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Services",
                itemListElement: services.map((s) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: s.name,
                    description: s.blurb,
                    serviceType: s.serviceType,
                    provider: { "@id": "https://devrob.in/#person" },
                  },
                })),
              },
            },
          ],
        }}
      />
    </>
  );
}
