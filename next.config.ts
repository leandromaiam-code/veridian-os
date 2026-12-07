import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // O funil "Empreenda com IA" é só em português.
  async rewrites() {
    return [{ source: "/pt/ia-integrada", destination: "/ia-integrada.html" }];
  },
  async redirects() {
    return [{ source: "/empreenda", destination: "/pt/empreenda", permanent: false }];
  },
};

export default nextConfig;
