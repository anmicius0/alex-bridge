import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Header } from '@components/layout/Header';
import { Footer } from '@components/layout/Footer';
import { FlashBanner } from '@components/layout/FlashBanner';
import { GovukInit } from '@components/layout/GovukInit';
import { siteName } from '@lib/site';
import './govuk-compiled.css';

const description =
  'Alexander Smirnov ist Ihr professioneller Bridge-Lehrer und Coach (Deutscher Meister). Buchen Sie Premium-Bridge-Kurse, Seminare und Reisen in Lübeck, Travemünde und online.';

export const metadata: Metadata = {
  metadataBase: new URL('https://bridge-mit-alexander.de'),
  title: { default: siteName, template: `%s – ${siteName}` },
  description,
  keywords:
    'Bridge Lehrer, Bridge Kurs, Bridge Unterricht, Bridge Coaching, Alexander Smirnov, Bridge Reisen, Lübeck, Travemünde, Timmendorfer Strand, Alleinspiel, Reizung, Gegenspiel',
  authors: [{ name: 'Alexander Smirnov' }],
  alternates: { canonical: '/' },
  applicationName: siteName,
  formatDetection: { telephone: false },
  openGraph: {
    title: siteName,
    description,
    url: '/',
    siteName,
    type: 'website',
    locale: 'de_DE',
  },
  twitter: { card: 'summary_large_image', title: siteName, description },
  icons: {
    icon: ['/favicon.ico', '/favicon-32x32.png', '/favicon-16x16.png'],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  verification: { google: 'd1e-XaWdje3IjMVq1UjHI7kV6BjaIXJw6eZNwDg4eOY' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de" className="govuk-template">
      <head>
        <meta name="theme-color" content="#1d70b8" />
      </head>
      <body className="govuk-template__body" suppressHydrationWarning>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.body.className += ' js-enabled' + ('noModule' in HTMLScriptElement.prototype ? ' govuk-frontend-supported' : '');",
          }}
        />
        <a
          href="#main-content"
          className="govuk-skip-link"
          data-module="govuk-skip-link"
        >
          Zum Hauptinhalt springen
        </a>
        <Header />
        <FlashBanner />
        {children}
        <Footer />
        <GovukInit />
      </body>
    </html>
  );
}
