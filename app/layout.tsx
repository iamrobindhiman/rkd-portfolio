import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Clarity from "@/components/analytics/Clarity";
import { ThemeProvider } from "@/components/ThemeProvider";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import SeaLife from "@/components/sea/SeaLife";
import CommandPalette from "@/components/search/CommandPalette";
import { getSearchIndex } from "@/lib/searchIndex";
import { services } from "@/lib/services";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Gabarito } from "next/font/google";
import "./globals.css";

const head = Gabarito({ subsets: ["latin", "latin-ext"], variable: "--font-head" });
const text = Atkinson_Hyperlegible_Next({ subsets: ["latin", "latin-ext"], style: ["normal", "italic"], variable: "--font-text" });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--font-mono", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL("https://devrob.in"),
  title: {
    default: "Robin Dhiman — Senior web engineer",
    template: "%s · Robin Dhiman",
  },
  description:
    "Robin Dhiman. Senior web engineer. Fifteen years. Magento 2, Shopify, WordPress, Next.js. Currently shipping magento2-module-llms-txt.",
  keywords: [
    "Robin Dhiman",
    "Magento 2 developer",
    "senior web engineer",
    "llms.txt Magento",
    "Hyvä developer",
    "PHP engineer",
    "Next.js developer",
  ],
  authors: [{ name: "Robin Dhiman", url: "https://devrob.in" }],
  creator: "Robin Dhiman",
  publisher: "Robin Dhiman",
  alternates: {
    canonical: "https://devrob.in",
  },
  openGraph: {
    type: "website",
    url: "https://devrob.in",
    siteName: "Robin Dhiman",
    title: "Robin Dhiman — Senior web engineer · Magento 2 · Next.js",
    description:
      "Senior web engineer with fifteen years in Magento 2, Shopify, WordPress, and Next.js. Currently shipping magento2-module-llms-txt for AI discoverability.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Robin Dhiman — Senior web engineer · Magento 2 · Next.js",
    description:
      "Senior web engineer with fifteen years in Magento 2, Shopify, WordPress, and Next.js. Currently shipping magento2-module-llms-txt for AI discoverability.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth" className={`${head.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <meta property="og:logo" content="https://devrob.in/logo" />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://devrob.in/#person",
                name: "Robin Dhiman",
                url: "https://devrob.in",
                image: "https://devrob.in/robin.jpg",
                sameAs: [
                  "https://github.com/iamrobindhiman",
                  "https://www.linkedin.com/in/iamrobindhiman/",
                  "https://x.com/IAmRobinDhiman",
                ],
                email: "mailto:hello@devrob.in",
                description:
                  "Senior e-commerce engineer with fifteen years building production stores. Magento 2 / Hyvä specialist, working across Shopify, WooCommerce, Laravel, BigCommerce, and custom PHP.",
                jobTitle: "Senior web engineer",
                knowsAbout: [
                  "Magento 2", "Hyvä", "PHP", "Shopify", "WooCommerce",
                  "WordPress", "Laravel", "BigCommerce", "Next.js",
                  "E-commerce", "Performance optimization", "AI discoverability",
                ],
                hasOccupation: {
                  "@type": "Occupation",
                  name: "Web engineer",
                  occupationalCategory: "Web developer (15-1254.00)",
                },
                areaServed: "Worldwide",
                makesOffer: services.map((s) => ({
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: s.name,
                    description: s.blurb,
                    serviceType: s.serviceType,
                  },
                })),
              },
              {
                "@type": "WebSite",
                "@id": "https://devrob.in/#website",
                url: "https://devrob.in",
                name: "Robin Dhiman",
                publisher: { "@id": "https://devrob.in/#person" },
                inLanguage: "en-US",
              },
            ],
          }}
        />
        <ThemeProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
          <SeaLife />
          <CommandPalette items={getSearchIndex()} />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <Clarity />
      </body>
    </html>
  );
}
