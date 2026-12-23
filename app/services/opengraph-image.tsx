import { ogCard } from "@/lib/og";

export const alt = "Services — Robin Dhiman";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return ogCard({ title: "Magento is my deep end.", sub: "Robin Dhiman, senior e-commerce engineer." });
}
