import { ogCard } from "@/lib/og";

export const alt = "Robin Dhiman — Senior web engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({ title: "Hi, I'm Robin.", sub: "Senior web engineer. Magento 2, Hyvä, Shopify and Next.js." });
}
