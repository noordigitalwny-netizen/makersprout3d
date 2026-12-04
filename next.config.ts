import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Tailwind CSS v4 runs through its Turbopack loader. Without this rule,
  // `@import "tailwindcss"` in globals.css is never compiled and the site
  // renders unstyled.
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Vercel deployment optimization
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
