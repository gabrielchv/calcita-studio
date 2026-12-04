import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // The app lives in apps/v1 inside an npm workspace; trace from the repo root
  // so the standalone bundle carries the hoisted node_modules.
  outputFileTracingRoot: path.join(process.cwd(), "..", ".."),
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // Artwork ships pre-generated AVIF/WebP through <picture>; next/image is not
    // used so quality stays controlled per asset by scripts/optimize-images.mjs.
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        // Derivative filenames are size-addressed, so they never change.
        source: "/media/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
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
