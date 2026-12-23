import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import PageSea from "@/components/sea/PageSea";
import PaperObject from "@/components/sea/PaperObject";
import { Robin } from "@/components/sea/Robin";
import { Edge } from "@/components/sea/paper";
import {
  services,
  SERVICES_TAGLINE,
  SERVICES_INTRO,
  SERVICES_HOW,
  SERVICES_EMAIL_HREF,
} from "@/lib/services";

export const metadata: Metadata = {
  title: "Services — Robin Dhiman",
  description:
    "Hire Robin Dhiman: Magento 2 & Hyvä development, performance audits, AI discoverability, senior contract engineering, and PHP/e-commerce builds across Shopify, WooCommerce, Laravel & more.",
  alternates: { canonical: "https://devrob.in/services" },
  openGraph: {
    title: "Services — Robin Dhiman",
    description:
      "Magento specialist and senior PHP/e-commerce engineer, available for select engagements.",
    url: "https://devrob.in/services",
    type: "website",
  },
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
              <li key={s.id}>
                <PaperObject id={s.id} />
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.blurb}</p>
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
              name: "Services — Robin Dhiman",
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

/** The robin heading down the marker line. */
function Descent() {
  return (
    <div className="descent" aria-hidden="true">
      <span className="line" />
      {["Shopify", "WooCommerce", "Laravel", "Magento 2"].map((n) => <span key={n} className="mark">{n}</span>)}
      <Robin gear />
    </div>
  );
}
