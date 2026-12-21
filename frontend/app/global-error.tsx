"use client";

/**
 * Last-resort error page, used when the root layout itself fails.
 * It replaces the whole document, so it can't rely on the site's CSS or fonts.
 */
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: 24,
          textAlign: "center",
          background: "#0B1F1A",
          color: "#EFF5EA",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 32 }}>JobSphere is having trouble</h1>
        <p style={{ margin: 0, color: "#9DB3A8", maxWidth: 420 }}>Please try again in a moment.</p>
        <button
          type="button"
          onClick={reset}
          style={{ marginTop: 8, height: 44, padding: "0 20px", border: 0, borderRadius: 999, background: "#C6F432", color: "#0B1F1A", fontSize: 15, fontWeight: 600, cursor: "pointer" }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
