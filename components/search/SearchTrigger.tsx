"use client";

import { Search } from "lucide-react";

export default function SearchTrigger() {
  return (
    <button
      type="button"
      className="search-btn"
      aria-label="Search the site"
      title="Search (⌘K)"
      onClick={() => window.dispatchEvent(new Event("rd:open-search"))}
    >
      <Search size={20} strokeWidth={2.4} aria-hidden />
    </button>
  );
}
