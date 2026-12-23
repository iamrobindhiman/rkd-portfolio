import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { getAllPosts } from "@/lib/posts";
import { Edge } from "@/components/sea/paper";
import WritingList from "@/components/writing/WritingList";

export const metadata: Metadata = pageMeta(
  "/blog",
  "Magento 2, Hyvä and e-commerce articles | Robin Dhiman",
  "Practical notes on Magento 2, Hyvä, Shopify and WooCommerce: performance, security, debugging and AI search, from real online stores. By Robin Dhiman.",
);

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <WritingList posts={posts} />
      <Edge from="sand" lip="sand2" to="abyss" />
    </>
  );
}
