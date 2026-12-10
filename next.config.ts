import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // The marketing site is still the single designed page in public/site.html.
  async rewrites() {
    return [{ source: "/", destination: "/site.html" }];
  },
};

export default nextConfig;
