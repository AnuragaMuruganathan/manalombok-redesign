import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Images are pre-resized to WebP widths by scripts/images.mjs and served as
  // static files, so the Vercel Image Optimization quota is never used.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
