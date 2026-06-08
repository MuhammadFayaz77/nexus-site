// =============================================================
// Root layout — wraps all pages with theme, fonts, metadata
// =============================================================

import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://nexus.studio'),
  title: {
    default: 'Nexus — Senior Full-Stack Developer',
    template: '%s | Nexus',
  },
  description:
    'Full-stack developer building production apps with Next.js, React, Node.js, Express, REST APIs, MongoDB, PostgreSQL, auth, and deployment.',
  keywords: [
    'full stack developer', 'Next.js', 'React', 'Node.js', 'Express', 'REST API',
    'MongoDB', 'PostgreSQL', 'TypeScript', 'Tailwind CSS', 'authentication',
  ],
  authors: [{ name: 'Nexus Studio', url: 'https://nexus.studio' }],
  creator: 'Nexus Studio',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://nexus.studio',
    siteName: 'Nexus',
    title: 'Nexus — Senior Full-Stack Developer',
    description: 'Production-ready full-stack apps — frontend, API, database, auth, and deploy.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nexus Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus — Senior Full-Stack Developer',
    description: 'Production-ready full-stack apps — frontend, API, database, auth, and deploy.',
    creator: '@nexusstudio',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  verification: {
    google: 'H_3kkHZtcOP4urhRl8UIEyNYm2_XAuHrtegjEIumT1I',
  },
  manifest: '/site.webmanifest',
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)',  color: '#0a0a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
