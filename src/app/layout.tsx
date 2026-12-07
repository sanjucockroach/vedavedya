import type { Metadata, Viewport } from 'next';
import { Crimson_Text, Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/custom/providers';

/* The vedavedya.com pairing: Crimson Text (scholarly serif display) for
   headings, Inter for prose and interface. Small-caps eyebrow labels and
   gold rules carry the editorial rhythm. */
const display = Crimson_Text({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans-body',
  display: 'swap',
});

const mono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-data',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://vedavedya.com'),
  title: {
    default: 'VEDA VEDYA | Knowledge Worth Knowing',
    template: '%s | VEDA VEDYA',
  },
  description:
    'UPSC preparation built on administrative thinking — not memorisation. Train judgment that converts knowledge into marks. It is Judgment, Not Just Knowledge.',
  keywords: [
    'UPSC preparation',
    'UPSC CSE coaching',
    'judgment not just knowledge',
    'cognitive training UPSC',
    'trap architecture decision audit',
    'Prelims test series',
    'GS foundation interactive learning',
    'ASU administrative simulation',
    'Anthropology optional notes',
    'daily news analysis UPSC',
  ],
  icons: {
    icon: [
      { url: '/brand/favicon.ico?v=1', sizes: '48x48', type: 'image/x-icon' },
      { url: '/brand/favicon-32.png?v=1', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon-16.png?v=1', sizes: '16x16', type: 'image/png' },
      { url: '/brand/icon-192.png?v=1', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/brand/apple-touch-icon.png?v=1',
  },
  openGraph: {
    title: 'VEDA VEDYA | Knowledge Worth Knowing',
    description:
      'UPSC preparation built on administrative thinking — not memorisation. Train judgment that converts knowledge into marks. It is Judgment, Not Just Knowledge.',
    images: [{ url: '/brand/og.png', width: 1200, height: 630, alt: 'VEDA VEDYA — Knowledge Worth Knowing' }],
    type: 'website',
    siteName: 'VEDA VEDYA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'VEDA VEDYA | Knowledge Worth Knowing',
    description: 'UPSC preparation built on administrative thinking — not memorisation.',
    images: ['/brand/og.png'],
  },
};

export const viewport: Viewport = {
  themeColor: '#0d1b2a',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
