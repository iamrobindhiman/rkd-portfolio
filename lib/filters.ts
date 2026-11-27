// Filter chips for the Writing and Work pages.
// Matching is on whole, lower-cased tags: substring matching made "AI" catch "Tailwind".

export type Chip<T> = { label: string; match: (item: T) => boolean };

const norm = (tags: string[]) => tags.map((t) => t.trim().toLowerCase());
const hasAny = (tags: string[], wanted: string[]) => norm(tags).some((t) => wanted.includes(t));

type Tagged = { tags: string[] };

export const writingChips: Chip<Tagged>[] = [
  { label: "Magento", match: (p) => hasAny(p.tags, ["magento 2", "magento", "hyvä", "hyva"]) },
  { label: "Shopify", match: (p) => hasAny(p.tags, ["shopify", "liquid"]) },
  { label: "WordPress", match: (p) => hasAny(p.tags, ["wordpress", "woocommerce"]) },
  { label: "PHP", match: (p) => hasAny(p.tags, ["php", "php 8"]) },
  { label: "Frontend", match: (p) => hasAny(p.tags, ["frontend", "javascript", "css", "tailwind css"]) },
  { label: "Performance", match: (p) => hasAny(p.tags, ["performance"]) },
  { label: "Security", match: (p) => hasAny(p.tags, ["security"]) },
  { label: "AI", match: (p) => hasAny(p.tags, ["ai", "ai-assisted development"]) },
];

type WorkLike = { tags: string[]; category?: string };

const isOpenSource = (w: WorkLike) => w.category?.toLowerCase() === "open source";
const platformChips: Chip<WorkLike>[] = [
  { label: "Magento", match: (w) => hasAny(w.tags, ["magento 2", "magento"]) },
  { label: "Shopify", match: (w) => hasAny(w.tags, ["shopify"]) },
  { label: "WordPress", match: (w) => hasAny(w.tags, ["wordpress", "woocommerce"]) },
];

export const workChips: Chip<WorkLike>[] = [
  ...platformChips,
  { label: "Open source", match: isOpenSource },
  // Anything not on the three main platforms and not open source (Laravel, Webflow, …).
  { label: "Other", match: (w) => !isOpenSource(w) && !platformChips.some((c) => c.match(w)) },
];

/** Chips that match at least one item, with "All" first. */
export function chipsFor<T>(chips: Chip<T>[], items: T[]) {
  return [
    { label: "All", count: items.length },
    ...chips
      .map((c) => ({ label: c.label, count: items.filter(c.match).length }))
      .filter((c) => c.count > 0),
  ];
}

export function applyChip<T>(chips: Chip<T>[], items: T[], label: string): T[] {
  const chip = chips.find((c) => c.label === label);
  return chip ? items.filter(chip.match) : items;
}
