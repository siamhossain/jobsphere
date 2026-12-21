import { ImageResponse } from "next/og";
import { getJobById } from "@/lib/api";
import { SITE_NAME } from "@/lib/config";

export const alt = "Job on JobSphere";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Preview card for one job when its link is shared: title, company and location. */
export default async function JobOpengraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const job = await getJobById(id).catch(() => null);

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
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: 15, background: "#C6F432", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#0B1F1A" strokeWidth={2.4} strokeLinecap="round">
              <circle cx="12" cy="12" r="8" />
              <path d="M4 12h16M12 4a12 12 0 0 1 0 16" />
            </svg>
          </div>
          <span style={{ fontSize: 32, fontWeight: 700 }}>{SITE_NAME}</span>
          {job?.featured && (
            <span style={{ marginLeft: "auto", padding: "8px 20px", borderRadius: 999, background: "rgba(255,122,89,0.18)", color: "#FF7A59", fontSize: 24, fontWeight: 600 }}>
              Featured
            </span>
          )}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {job && (
            <span style={{ display: "flex", alignSelf: "flex-start", padding: "8px 20px", borderRadius: 999, border: "2px solid rgba(239,245,234,0.2)", color: "#9DB3A8", fontSize: 26 }}>
              {job.category}
            </span>
          )}
          <span style={{ fontSize: job && job.title.length > 32 ? 64 : 80, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            {job?.title ?? "Find your next job"}
          </span>
          <span style={{ fontSize: 34, color: "#C6F432" }}>
            {job ? `${job.company} · ${job.location}` : "Search open roles and apply in minutes."}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
