import type { NextConfig } from "next";

// Static export: the app is a set of static files + client-side calls to the
// official Wix Headless APIs. No server to pay for or maintain.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
