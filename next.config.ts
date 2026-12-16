import type { NextConfig } from 'next';
import path from 'node:path';

const nextConfig: NextConfig = {
  // Dev only: ngrok tunnels get a new random subdomain per session.
  allowedDevOrigins: ['*.ngrok-free.app'],
  sassOptions: {
    loadPaths: [path.join(process.cwd(), 'node_modules')],
    quietDeps: true,
    silenceDeprecations: [
      'import',
      'legacy-js-api',
      'global-builtin',
      'color-4-api',
    ],
  },
  async redirects() {
    return [
      { source: '/calendar/online', destination: '/kurse', permanent: true },
      {
        source: '/calendar/:slug',
        destination: '/kurse/:slug',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
