import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  // BRIEF §5: the old Tier 2 enclosure page is now part of the grease sprayer case study.
  async redirects() {
    return [
      {
        source: "/work/grease-sprayer-enclosure",
        destination: "/work/grease-sprayer",
        permanent: true,
      },
    ];
  },
  // A stray package-lock.json in the user folder confuses root detection.
  turbopack: { root: process.cwd() },
};

export default nextConfig;
