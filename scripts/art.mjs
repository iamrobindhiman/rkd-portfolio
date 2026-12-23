// Check an article object, and optionally print a picture of it.
//   node scripts/art.mjs <file.json>          exit 0 if fine; otherwise prints what is wrong, exit 1
//   node scripts/art.mjs <file.json> --svg    same check, then prints an SVG preview
import { readFileSync } from "node:fs";
import { artSvg, checkArt } from "../lib/art.mjs";

const [file, flag] = process.argv.slice(2);
let art, bad;
try {
  art = JSON.parse(readFileSync(file, "utf8"));
  bad = checkArt(art);
} catch (e) {
  bad = [e.message];
}
if (bad.length) {
  console.error(bad.join("\n"));
  process.exit(1);
}
if (flag === "--svg") console.log(artSvg(art));
