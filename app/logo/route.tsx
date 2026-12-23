import { ImageResponse } from "next/og";
import { OgRobin } from "@/lib/og";

export async function GET() {
  return new ImageResponse(
    (
      <div style={{ width: 512, height: 512, background: "#96e3da", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <OgRobin width={380} />
      </div>
    ),
    { width: 512, height: 512 },
  );
}
