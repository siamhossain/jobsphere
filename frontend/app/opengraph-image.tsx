import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/lib/config";

export const alt = "JobSphere: find the job that fits your life";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview image shown when a JobSphere link is shared on social media or in chat apps. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, #2a4a1f 0%, #0B1F1A 55%)",
          color: "#EFF5EA",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 64, height: 64, borderRadius: 18, background: "#C6F432", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="#0B1F1A" strokeWidth={2.4} strokeLinecap="round">
              <circle cx="12" cy="12" r="8" />
              <path d="M4 12h16M12 4a12 12 0 0 1 0 16" />
            </svg>
          </div>
          <span style={{ fontSize: 40, fontWeight: 700 }}>{SITE_NAME}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            <span>Find the job that fits your life,</span>
            <span style={{ color: "#C6F432" }}>not just your CV</span>
          </div>
          <span style={{ fontSize: 30, color: "#9DB3A8" }}>Search open roles and apply in minutes.</span>
        </div>
      </div>
    ),
    size,
  );
}
