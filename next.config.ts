import type { NextConfig } from 'next';

const DAY = 60 * 60 * 24;

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    // Keep resized images for a week instead of re-encoding every 4 hours.
    // Rename a file when replacing it so visitors get the new version at once.
    minimumCacheTTL: 7 * DAY,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    // Files in /public are served with max-age=0 by default.
    return [
      {
        source: '/:dir(categories|photo|sneakers)/:path+',
        headers: [
          {
            key: 'Cache-Control',
            value: `public, max-age=${DAY}, stale-while-revalidate=${7 * DAY}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
