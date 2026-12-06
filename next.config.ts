import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // The publish builder cannot accept the loopback socket Turbopack uses for
    // its PostCSS child process. Run that work in a worker thread instead.
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
