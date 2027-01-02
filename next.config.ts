import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    // 90 is for the service and concept pictures, which have small text in them
    qualities: [75, 90],
  },
};

export default nextConfig;
