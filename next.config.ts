import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Enable turbopack (handled mostly via dev script in next 15)
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io"
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
