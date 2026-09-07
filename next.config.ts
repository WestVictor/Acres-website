import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hides the dev-mode "N issues" corner badge (cosmetic only — it's the
  // build-activity/ESLint indicator, never shown in production builds).
  devIndicators: false,
};

export default nextConfig;
