"use client";

import { useTheme } from "next-themes";

// Both labels are always in the page and CSS shows the right one for the current
// theme, so there is nothing to guess before the browser knows which theme it is.
export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button type="button" className="mode" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
      <span className="when-day">Night dive</span>
      <span className="when-night">Back to day</span>
    </button>
  );
}
