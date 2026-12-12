import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** 180x180 home-screen icon for iPhone and iPad (they ignore SVG favicons). Same mark as /favicon.svg. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#faf7f2" }}>
        <svg width="132" height="132" viewBox="0 0 32 32">
          <path d="M4 6.6Q4 4 6.6 4h18.8Q28 4 28 6.6q0 1.1-.9 1.9L19 15.6V20q0 1.3-1.2 1.7l-3 1Q13 23.3 13 21.4v-5.8L4.9 8.5Q4 7.7 4 6.6z" fill="#3b4cff" />
          <ellipse cx="16" cy="6.3" rx="9.6" ry="1.6" fill="#d4f35a" />
          <circle cx="16" cy="28" r="2.6" fill="#ff6f9f" />
        </svg>
      </div>
    ),
    size,
  );
}
