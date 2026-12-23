import type { CSSProperties } from "react";
import { GEAR_TUBE, GEAR_TIP, GEAR_STRAP, GEAR_LENS } from "./gear";

// Each facet exists twice on a 64 x 50 grid: `bird` is its shape in the folded robin,
// `sheet` its shape in the flat square. The sheet shapes tile the square (9,2 to 55,48)
// exactly, so a photo printed on every facet lines up into one picture when it is flat.
const facets = [
  { bird: "2,27 16,18 26,21 39,3 43,26 62,17 54,36 36,37 28,47 15,38", sheet: "9,25 9,12 9,2 32,2 55,2 55,14 55,36 55,48 32,48 9,48" },
  { bird: "2,27 16,18 26,21 16,29", sheet: "9,48 9,36 9,25 32,48" },
  { bird: "16,29 26,21 39,3 32,30", sheet: "9,25 9,2 32,2 32,25" },
  { bird: "39,3 43,26 32,30", sheet: "32,2 55,2 32,25" },
  { bird: "16,29 32,30 28,47", sheet: "9,25 32,25 32,48" },
  { bird: "32,30 62,17 36,37 28,47", sheet: "32,25 55,2 55,25 32,48" },
  { bird: "54,36 36,37 62,17", sheet: "55,48 32,48 55,25" },
];

function clip(points: string) {
  const pct = points.split(" ").map((p) => {
    const [x, y] = p.split(",").map(Number);
    return `${+((x / 64) * 100).toFixed(3)}% ${+((y / 50) * 100).toFixed(3)}%`;
  });
  return `polygon(${pct.join(", ")})`;
}

export type Phase = "intro" | "bird" | "flat";

export default function FoldingRobin({ phase, early = false }: { phase: Phase; early?: boolean }) {
  return (
    <div
      className={`fold is-${phase}${early ? " is-early" : ""}`}
      role="img"
      aria-label={phase === "flat" ? "Robin with a snorkel mask pushed up on his forehead, sea behind him" : "An orange paper robin wearing a snorkel mask"}
    >
      {facets.map((f, i) => (
        <span
          key={i}
          className="facet"
          style={{ "--b": clip(f.bird), "--s": clip(f.sheet), "--c": `var(--c${i})`, "--i": i } as CSSProperties}
        >
          <span className="print" />
        </span>
      ))}
      <svg className="gear" viewBox="0 0 64 50" aria-hidden="true">
        <g className="face">
          <path d="M2 27 7.8 23.2 8.6 28.2Z" fill="#ffd25e" />
          <path d="M2 27 8.6 28.2 6.9 31.1Z" fill="#e9a92a" />
          <circle cx="15.6" cy="23.1" r="3.4" fill="#d9f7f5" />
        </g>
        <path className="tube" pathLength={1} d={GEAR_TUBE} />
        <path className="tube-tip" d={GEAR_TIP} />
        <path className="strap" d={GEAR_STRAP} />
        <path className="lens" d={GEAR_LENS} />
        <g className="face">
          <g className="lid">
            <circle cx="15.6" cy="23.1" r="2.5" fill="#0b2430" />
            <circle className="glint" cx="14.8" cy="22.3" r=".9" fill="#fff" />
          </g>
        </g>
        <path className="frame" d={GEAR_LENS} />
        <g className="puff" fill="none" stroke="#fff" strokeWidth=".55">
          <circle cx="29.4" cy="-7" r="1.3" />
          <circle cx="32" cy="-6" r=".8" />
          <circle cx="27.4" cy="-6.4" r=".7" />
        </g>
        <g fill="none" stroke="#fff" strokeWidth=".5">
          <circle className="bub" cx="4" cy="20" r="1.1" />
          <circle className="bub bub-2" cx="1.6" cy="16" r=".7" />
        </g>
      </svg>
    </div>
  );
}
