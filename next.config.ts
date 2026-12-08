import type { NextConfig } from "next";

// Fully static site for GitHub Pages: `next build` writes plain HTML to out/.
// Cache Components and Partial Prefetching are not supported with static export.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // /about/ -> out/about/index.html
  images: { unoptimized: true },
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
