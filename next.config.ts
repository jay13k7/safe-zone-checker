import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export', // static export -> ./out (deploy to Cloudflare Pages)
  images: { unoptimized: true },
};

export default nextConfig;
