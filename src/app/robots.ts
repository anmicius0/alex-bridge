import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/design-system', '/konto', '/auth'],
    },
    sitemap: 'https://bridge-mit-alexander.de/sitemap.xml',
  };
}
