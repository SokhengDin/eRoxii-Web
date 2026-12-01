/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
  },
  output: 'standalone',
  // A new value per build: picture URLs change with each deploy (see lib/asset.ts).
  env: { NEXT_PUBLIC_ASSET_V: Date.now().toString(36) },
  compress: true,
  // Screens and the logo change only with a new deploy: let phones keep them for a week.
  async headers() {
    return [
      { source: '/shots/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' }] },
      { source: '/logo.png',     headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};

export default nextConfig;
