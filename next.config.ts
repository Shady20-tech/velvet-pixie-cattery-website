import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Allows the sandbox preview host to load dev assets.
  allowedDevOrigins: ["*.prod-runtime.all-hands.dev"],
};

export default nextConfig;
