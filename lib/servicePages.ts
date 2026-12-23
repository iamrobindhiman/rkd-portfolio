import { YEARS } from "./site";

export type ServicePage = {
  slug: string;
  art: string;          // paper object id
  name: string;         // short name for links
  title: string;        // <title>
  description: string;  // search snippet
  h1: string;
  intro: string;
  listTitle: string;
  list: { h: string; p: string; post?: string }[];
  projects: string[];   // work ids
  posts: string[];      // article slugs
  faq: { q: string; a: string }[];
};

// Every claim here comes from the work list, the timeline, the services copy or an article.
export const servicePages: ServicePage[] = [
  {
    slug: "magento-2-development",
    art: "magento-hyva",
    name: "Magento 2 development",
    title: "Magento 2 developer for hire | Robin Dhiman",
    description: `Adobe Commerce certified Magento 2 developer with ${YEARS} years in e-commerce. Custom modules, multi-store builds, migrations and payment or ERP integrations.`,
    h1: "Magento 2 development",
    intro: `I've built online stores for ${YEARS} years, and Magento is where I've gone deepest. I'm Adobe Commerce certified, and I work on the back end, the storefront and the integrations in between.`,
    listTitle: "What I can take on",
    list: [
      { h: "Custom modules", p: "Features built as proper modules, so they survive the next Magento upgrade. Two of mine are open source, so you can read the code before you hire me." },
      { h: "Multi-store and multi-language builds", p: "One codebase, several countries. The Ballzy build ran five country stores in six languages." },
      { h: "Payments, ERP and marketplace integrations", p: "Order, stock and payment syncs that retry safely and don't slow the store down.", post: "the-handshake-tax-reuse-your-http-client-in-magento-integrations" },
      { h: "Magento 1 to Magento 2 migrations", p: "Moving the catalog, customers and custom features across, including the database details that quietly lose data.", post: "migrating-a-magento-2-store-from-utf8-to-utf8mb4-without-losing-data" },
    ],
    projects: ["W-002", "W-004", "W-003", "W-013"],
    posts: ["the-area-dixml-that-switched-off-magentos-checkout-checks", "unserialize-is-the-magento-footgun-nobody-audits", "the-admin-grid-tax-in-magento-2-and-a-one-file-way-around-it"],
    faq: [
      { q: "Do you work with Adobe Commerce as well as Magento Open Source?", a: "Yes. They share the same core, and I'm Adobe Commerce certified." },
      { q: "Can you join a team we already have?", a: "Yes. I can join for a sprint or a season to scope, build and unblock the hard parts." },
      { q: "Which time zones do you cover?", a: "I'm based in India and work remotely, with hours that overlap both Europe and the US." },
    ],
  },
  {
    slug: "hyva-development",
    art: "contract",
    name: "Hyvä development",
    title: "Hyvä developer for Magento 2 stores | Robin Dhiman",
    description: "Hyvä theme development and Luma to Hyvä migrations for Magento 2, by a developer who knows the back end too: Tailwind CSS, Alpine.js and extension fixes.",
    h1: "Hyvä development for Magento 2",
    intro: "Hyvä replaces Magento's old Luma frontend with a much lighter one built on Tailwind CSS and Alpine.js. I build Hyvä storefronts, and move existing Luma stores over to it.",
    listTitle: "What I can take on",
    list: [
      { h: "Luma to Hyvä migrations", p: "Listing what your storefront does today, what Hyvä already covers and what needs rebuilding, before anyone starts coding." },
      { h: "Themes and components", p: "Custom Hyvä themes with Tailwind CSS, including the cases where a style silently does nothing.", post: "three-reasons-a-tailwind-v4-utility-silently-does-nothing-in-hyva" },
      { h: "Alpine.js behaviour", p: "Menus, filters and product options without a heavy framework, and with the parts a framework used to handle for you.", post: "what-a-minimal-js-framework-hands-back-to-you" },
      { h: "Extension compatibility", p: "Finding which of your extensions were written for Luma, then adding a compatibility module or rebuilding the part shoppers see." },
    ],
    projects: [],
    posts: ["the-admin-grid-tax-in-magento-2-and-a-one-file-way-around-it", "the-docs-were-right-for-a-version-i-didnt-have-installed", "the-eav-tax-why-magento-product-loads-are-slow"],
    faq: [
      { q: "Will my extensions still work on Hyvä?", a: "Extensions that only change the admin or the back end usually carry on as they are. Ones that add something to the storefront were often written for Luma, so they need a compatibility module or some rework. That list is the first thing to check." },
      { q: "Does Hyvä fix a slow store by itself?", a: "It fixes a heavy frontend. If the server is slow to answer, because of product loading, price rules or an extension, that needs its own fix." },
      { q: "Do we have to redesign the store?", a: "No. A migration can keep your current design, though it's a good moment to fix what has been annoying you." },
    ],
  },
  {
    slug: "magento-performance-audit",
    art: "performance",
    name: "Magento performance audits",
    title: "Magento 2 performance audit and speed fixes | Robin Dhiman",
    description: "Slow Magento 2 store? I trace the real cause, from product loads and price rules to extensions and slow checkout, and fix it with before and after numbers.",
    h1: "Magento performance audits",
    intro: "Stores slow down as the catalog and traffic grow. I trace where the time really goes, fix it, and show you the numbers before and after.",
    listTitle: "Does one of these sound familiar?",
    list: [
      { h: "Category pages crawl", p: "Often every attribute of every product is being loaded when the page needs five of them.", post: "the-eav-tax-why-magento-product-loads-are-slow" },
      { h: "Checkout drags when a sale is on", p: "Cart price rules run again every time the cart changes, and one badly built rule can cost everyone.", post: "why-magento-cart-price-rules-get-slow-at-checkout-and-how-to-find-the-culprit" },
      { h: "It got slow after an extension", p: "You can measure what each extension costs instead of switching them off one by one.", post: "which-magento-extension-is-slowing-you-down-stop-guessing" },
      { h: "Imports and syncs take all night", p: "Usually a new connection for every call, or a loop that gets slower the further it goes.", post: "paginating-magento-catalogs-without-offset" },
    ],
    projects: [],
    posts: ["enriching-a-large-magento-catalog-without-melting-the-indexer", "the-magento-n1-fix-that-hides-your-out-of-stock-products", "the-handshake-tax-reuse-your-http-client-in-magento-integrations"],
    faq: [
      { q: "What do I get at the end?", a: "The actual bottleneck, the fix, and before and after measurements." },
      { q: "Can't we just get a bigger server?", a: "Sometimes that buys time. If a page runs hundreds of queries it doesn't need, the bigger server runs them too." },
      { q: "Should we move to Hyvä instead?", a: "Hyvä helps when the frontend is the heavy part. An audit tells you whether it is." },
    ],
  },
];

/** The service that best fits an article's topic, for the link at its end. */
export function serviceFor(tags: string[]): { href: string; name: string } {
  const has = (t: string) => tags.includes(t);
  const slug = has("Hyvä") ? "hyva-development" : has("Magento 2") ? (has("Performance") ? "magento-performance-audit" : "magento-2-development") : "";
  const page = servicePages.find((s) => s.slug === slug);
  return page ? { href: `/services/${page.slug}`, name: page.name } : { href: "/services", name: "Ways I can help" };
}
