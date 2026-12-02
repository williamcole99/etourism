import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `npm run build` writes a complete static site to ./out
  // that can be uploaded to any host (Vercel, Netlify, Hostinger, cPanel…).
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
