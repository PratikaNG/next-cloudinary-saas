import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images:{ domains: ["img.clerk.com","res.cloudinary.com"],},
   eslint: {
    ignoreDuringBuilds: true, // disables ESLint during next build
  },
};

export default nextConfig;
