import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  experimental: { agentUpgrade: false },
  async redirects() {
    return [
      { source: "/models", destination: "/#services", permanent: false },
      { source: "/stories", destination: "/#work", permanent: false },
      { source: "/showroom", destination: "/#visit", permanent: false },
      { source: "/contact", destination: "/#quote", permanent: false },
    ];
  },
};
export default config;
