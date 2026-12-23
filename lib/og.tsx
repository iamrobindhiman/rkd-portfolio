import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Shape } from "./articleArt";
import { PAPER } from "./art.mjs";
import { GEAR_LENS, GEAR_STRAP, GEAR_TIP, GEAR_TUBE } from "@/components/sea/gear";

export const ogSize = { width: 1200, height: 630 };

const BIRD = [
  ["M2 27 16 18 26 21 39 3 43 26 62 17 54 36 36 37 28 47 15 38Z", "#a93210"],
  ["M2 27 16 18 26 21 16 29Z", "#ff6a2b"],
  ["M16 29 26 21 39 3 32 30Z", "#ffb067"],
  ["M39 3 43 26 32 30Z", "#ee7a35"],
  ["M16 29 32 30 28 47Z", "#ff8138"],
  ["M32 30 62 17 36 37 28 47Z", "#f05a1f"],
  ["M54 36 36 37 62 17Z", "#c23f14"],
  ["M2 27 7.8 23.2 8.6 28.2Z", "#ffd25e"],
  ["M2 27 8.6 28.2 6.9 31.1Z", "#e9a92a"]
];

export function OgRobin({ width }: { width: number }) {
  return (
    <svg width={width} height={(width * 57) / 64} viewBox="0 -7 64 57">
      {BIRD.map(([d, fill]) => <path key={d} d={d} fill={fill} />)}
      <path d={GEAR_TUBE} stroke="#0b2430" strokeWidth="2.7" fill="none" strokeLinecap="round" />
      <path d={GEAR_TIP} stroke="#ffd25e" strokeWidth="2.7" fill="none" strokeLinecap="round" />
      <path d={GEAR_STRAP} fill="#0b2430" />
      <path d={GEAR_LENS} fill="#d9f7f5" stroke="#0b2430" strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="15.6" cy="23.1" r="2.5" fill="#0b2430" />
      <circle cx="14.8" cy="22.3" r=".9" fill="#ffffff" />
    </svg>
  );
}

/** Share card: the title in the water, the robin beside it, the address on the sand. */
export async function ogCard({ title, sub, shapes }: { title: string; sub: string; shapes?: Shape[] }) {
  const size = title.length > 60 ? 54 : title.length > 34 ? 62 : 78;
  const font = await readFile(join(process.cwd(), "assets/Gabarito-Bold.ttf"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#96e3da", color: "#062f3e", fontFamily: "Gabarito" }}>
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M0 250 200 212 460 268 760 220 1000 262 1200 226V630H0Z" fill="#76d6cf" />
          <path d="M0 420 260 384 560 430 860 390 1200 424V630H0Z" fill="#54c3c2" />
          <path d="M0 520 220 536 520 514 820 540 1200 512V630H0Z" fill="#edcf93" />
          <path d="M0 544 300 534 640 554 940 536 1200 550V630H0Z" fill="#f8e6bb" />
        </svg>
        <div style={{ position: "absolute", right: 48, top: 110, display: "flex" }}>{shapes ? (
            <svg width="370" height="370" viewBox="-6 -6 112 112">
              {shapes.map(([fill, ...pts], i) => <polygon key={i} points={pts.map((p) => p.join(",")).join(" ")} fill={PAPER[fill as keyof typeof PAPER]} />)}
            </svg>
          ) : <OgRobin width={390} />}</div>
        <div style={{ position: "absolute", left: 64, top: 64, width: 670, display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: size, fontWeight: 700, lineHeight: 1.1, letterSpacing: "-0.02em" }}>{title}</div>
          <div style={{ fontSize: 30, marginTop: 22, lineHeight: 1.35 }}>{sub}</div>
        </div>
        <div style={{ position: "absolute", left: 64, bottom: 24, display: "flex", fontSize: 28, fontWeight: 700, alignItems: "center", gap: 14 }}>{shapes && <OgRobin width={52} />}devrob.in</div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Gabarito", data: font, weight: 700, style: "normal" }] },
  );
}
