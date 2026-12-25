import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Allows the sandbox preview host to load dev assets.
  allowedDevOrigins: ["*.prod-runtime.all-hands.dev"],
  // The demo build writes here so rebuilding the working tree cannot pull the
  // artifacts out from under a running preview.
  distDir: process.env.NEXT_DIST_DIR ?? ".next",
};

export default nextConfig;
