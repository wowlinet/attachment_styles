import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/relationship-report", destination: "/pricing", permanent: true },
    ];
  },
};

export default nextConfig;
