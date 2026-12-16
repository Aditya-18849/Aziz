import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Pin the project root (a stray lockfile in the user home folder confuses detection).
  turbopack: { root: process.cwd() },
  images: {
    // Required from Next.js 16 — the qualities the optimiser may serve.
    qualities: [75, 85],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
