import type { NextConfig } from "next";

// Static files, served from the root of gimphoto.diegochagas.com (Vercel).
// SITE_BASE_PATH is still honoured for hosting under a sub-path.
const basePath = process.env.SITE_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;
