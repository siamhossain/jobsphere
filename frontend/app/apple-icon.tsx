import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Home-screen icon for iPhone and iPad: the JobSphere globe on lime. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#C6F432" }}>
        <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#0B1F1A" strokeWidth={2.2} strokeLinecap="round">
          <circle cx="12" cy="12" r="8" />
          <path d="M4 12h16M12 4a12 12 0 0 1 0 16" />
        </svg>
      </div>
    ),
    size,
  );
}
