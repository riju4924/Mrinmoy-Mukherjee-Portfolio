import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // GitHub Pages configuration
  output: "export",
  basePath: "/Mrinmoy-Mukherjee-Portfolio",
  trailingSlash: true,

  // GitHub Pages does not support Next.js image optimization
  images: {
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;