import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    webVitalsAttribution: ["CLS", "FID", "FCP", "LCP", "TTFB"],
  },
};

export default nextConfig;
