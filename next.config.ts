import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    // Vercel's image optimizer serves AVIF/WebP at the size each device needs.
    formats: ["image/avif", "image/webp"],
    qualities: [75],
    // Product photos rarely change: keep optimized copies cached for 31 days.
    minimumCacheTTL: 2678400,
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
