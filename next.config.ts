import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  // A stray package-lock.json in the user folder confuses root detection.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
