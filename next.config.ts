import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The work list moved onto the homepage.
    return [{ source: "/work", destination: "/#work", permanent: true }];
  },
};

export default nextConfig;
