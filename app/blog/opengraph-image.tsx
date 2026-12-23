import { ogCard } from "@/lib/og";

export const alt = "Writing — Robin Dhiman";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({ title: "Writing", sub: "Notes on Magento, performance, security and AI, by Robin Dhiman." });
}
