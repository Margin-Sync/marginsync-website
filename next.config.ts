import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /** Old addresses that search results and earlier links still point at. */
  async redirects() {
    return [{ source: "/limitations", destination: "/roadmap", permanent: true }];
  },
};

export default nextConfig;
