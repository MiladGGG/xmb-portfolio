import path from "path";
import type { NextConfig } from "next";

const threeEntry = path.join(process.cwd(), "lib/three-entry.mjs");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentUpgrade: "security",
  },
  allowedDevOrigins: ['127.62.170.85'],

  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    resolveAlias: {
      three: "./lib/three-entry.mjs",
    },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "three$": threeEntry,
    };
    return config;
  },
};

export default nextConfig;
