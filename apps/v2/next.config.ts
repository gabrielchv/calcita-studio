import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // App lives in apps/v2 inside an npm workspace; trace from the repo root.
  outputFileTracingRoot: path.join(process.cwd(), "..", ".."),
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // The site ships pre-generated AVIF/WebP via <picture>; next/image is not used
    // for artwork so that quality is controlled per-asset by scripts/optimize-images.mjs.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Media filenames are content-addressed by size, so they can be immutable.
        source: "/media/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
