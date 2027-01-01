import { ImageResponse } from "next/og";
import { profile } from "@/lib/data";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Tanvi Yedvi portfolio";
export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "linear-gradient(135deg,#07060b 55%,#3b1d7a)", color: "#fff" }}>
      <div style={{ fontSize: 88 }}>{profile.name}</div>
      <div style={{ fontSize: 36, color: "#c4b5fd", marginTop: 16 }}>{profile.role}</div>
    </div>, size);
}
