import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable image optimization for raw public-served frames
  images: {
    unoptimized: true,
  },
  // Ensure static files in /public/frames are served as-is
  headers: async () => [
    {
      source: '/frames/:path*',
      headers: [
        { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
      ],
    },
  ],
};

export default nextConfig;
