import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { Edge } from "@/components/sea/paper";
import WritingList from "@/components/writing/WritingList";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical notes on e-commerce engineering — Magento 2, Hyvä, Next.js — by Robin Dhiman. Lessons from fifteen years of shipping production systems.",
  alternates: { canonical: "https://devrob.in/blog" },
  openGraph: {
    type: "website",
    url: "https://devrob.in/blog",
    siteName: "Robin Dhiman",
    title: "Writing — Robin Dhiman",
    description:
      "Technical notes on e-commerce engineering — Magento 2, Hyvä, Next.js — by Robin Dhiman. Lessons from fifteen years of shipping production systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Writing — Robin Dhiman",
    description:
      "Technical notes on e-commerce engineering — Magento 2, Hyvä, Next.js — by Robin Dhiman. Lessons from fifteen years of shipping production systems.",
  },
};

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <WritingList posts={posts} />
      <Edge from="sand" lip="sand2" to="abyss" />
    </>
  );
}
