import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "mi-en.vercel.app",
        pathname: "/assets/**",
      },
    ],
  },
};

export default nextConfig;
