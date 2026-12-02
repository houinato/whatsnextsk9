import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  outputFileTracingIncludes: {
    "/": ["./content/issues/**/*"],
    "/issues": ["./content/issues/**/*"],
    "/issues/[slug]": ["./content/issues/**/*"],
    "/feed.xml": ["./content/issues/**/*"],
    "/llms.txt": ["./content/issues/**/*"],
    "/sitemap.xml": ["./content/issues/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/issues/2026-11-20-first-friday-list",
        destination: "/issues",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
