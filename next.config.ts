import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // The marketing site is still the single designed page in public/site.html.
  async rewrites() {
    return [{ source: "/", destination: "/site.html" }];
  },
  // Long-lived caching for files whose content never changes under the same name.
  async headers() {
    return [
      { source: "/fonts/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      // fonts.css has no version in its name, so it stays revalidatable.
      { source: "/fonts/fonts.css", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
      { source: "/favicon.svg", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] },
    ];
  },
};

export default nextConfig;
