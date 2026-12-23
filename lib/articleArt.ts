import fs from "node:fs";
import path from "node:path";
import { checkArt } from "./art.mjs";

export type Shape = [fill: string, ...pts: [number, number][]];
export type Art = {
  idea: string;
  shapes: Shape[];
  move?: { kind: "lift" | "slide" | "spin" | "swing" | "stretch"; from: number; to: number; by?: number; at?: [number, number] };
};

const ART_DIR = path.join(process.cwd(), "content", "art");

/** The article's own object, or the universal one if it has none (or its file is broken). */
export function articleArt(slug: string): Art {
  for (const name of [slug, "_universal"]) {
    try {
      const art = JSON.parse(fs.readFileSync(path.join(ART_DIR, `${name}.json`), "utf8"));
      if (checkArt(art).length === 0) return art;
    } catch { /* no file: try the next */ }
  }
  throw new Error("content/art/_universal.json is missing or broken");
}
