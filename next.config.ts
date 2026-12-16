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
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Content-Security-Policy',
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
        ],
      },
    ];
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
