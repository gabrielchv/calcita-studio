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
  /**
   * The live site (WordPress) canonicalises with a trailing slash — /servicos/
   * — and 301s the bare path. Keeping the same shape means every already
   * indexed URL still resolves to the same path, with no mass redirect of the
   * whole site the day the domain moves.
   */
  trailingSlash: true,
  images: {
    // Artwork ships pre-generated AVIF/WebP through <picture>; next/image is not
    // used so quality stays controlled per asset by scripts/optimize-images.mjs.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      // WordPress leftovers the old sitemap advertised. There is no equivalent
      // page, so send them to the closest one instead of returning a hard 404
      // and dropping whatever link equity they carry. (`/servicos` → `/servicos/`
      // is not here on purpose: Next normalises the bare path before redirects
      // run, so an explicit rule would point at itself.)
      { source: "/hello-world", destination: "/", statusCode: 301 },
      { source: "/category/:path*", destination: "/", statusCode: 301 },
      { source: "/author/:path*", destination: "/sobre-nos/", statusCode: 301 },
      { source: "/feed", destination: "/", statusCode: 301 },
      { source: "/feed/:path*", destination: "/", statusCode: 301 },
      // Search Console may still hold the WordPress sitemap URL.
      { source: "/wp-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      { source: "/wp-sitemap-:rest.xml", destination: "/sitemap.xml", statusCode: 301 },
    ];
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
