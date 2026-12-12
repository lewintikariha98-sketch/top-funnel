import { ImageResponse } from "next/og";

export const dynamic = "force-static";

/** 1200x630 share card used by every page (WhatsApp, LinkedIn, X, Slack). */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#faf7f2",
          color: "#0d0d12",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <path d="M4 6.6Q4 4 6.6 4h18.8Q28 4 28 6.6q0 1.1-.9 1.9L19 15.6V20q0 1.3-1.2 1.7l-3 1Q13 23.3 13 21.4v-5.8L4.9 8.5Q4 7.7 4 6.6z" fill="#3b4cff" />
            <ellipse cx="16" cy="6.3" rx="9.6" ry="1.6" fill="#d4f35a" />
            <circle cx="16" cy="28" r="2.6" fill="#ff6f9f" />
          </svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: -1.5 }}>
            top<span style={{ color: "#3b4cff", marginLeft: 10 }}>funnel</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3.5, fontWeight: 600, maxWidth: 980 }}>
            Your first marketing job starts here.
          </div>
          <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
            {[
              ["Fresher jobs", "#d4f35a"],
              ["50 free CVs", "#ffd6e5"],
              ["Skill roadmaps", "#e3e6ff"],
            ].map(([t, c]) => (
              <div key={t} style={{ display: "flex", background: c, borderRadius: 999, padding: "12px 26px", fontSize: 30, fontWeight: 600 }}>
                {t}
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#5f5e66" }}>For marketers in India · top-funnel-nine.vercel.app</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
