import type { Metadata, Viewport } from 'next';
import { Source_Serif_4, IBM_Plex_Sans, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/custom/providers';

const display = Source_Serif_4({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const sans = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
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
  metadataBase: new URL('https://hyderabadiasacademy.vercel.app'),
  title: {
    default: 'Hyderabad IAS Academy | UPSC CSE, TSPSC & APPSC Coaching, SR Nagar',
    template: '%s | Hyderabad IAS Academy',
  },
  description:
    'Hyderabad IAS Academy (HIAS), S.R. Nagar, Hyderabad — teaching since 2022. UPSC CSE (Prelims + Mains, integrated), TSPSC Group 1, APPSC Group 1 & 2 and other State PSC batches led by Rohith Sir (10+ years), with a full test series, DAF-based mock interviews, bilingual English–Telugu teaching, hostel assistance and the Hyderabad IAS Academy app. One-week free demo classes — online or offline.',
  keywords: [
    'UPSC coaching Hyderabad',
    'IAS academy Hyderabad',
    'TSPSC Group 1 coaching SR Nagar',
    'APPSC coaching Hyderabad',
    'UPSC coaching near SR Nagar metro',
    'Hyderabad IAS Academy HIAS',
    'Rohith sir UPSC coaching Hyderabad',
    'free demo UPSC classes Hyderabad',
  ],
  icons: {
    icon: [
      { url: '/brand/favicon.ico?v=2', sizes: '48x48', type: 'image/x-icon' },
      { url: '/brand/favicon-32.png?v=2', sizes: '32x32', type: 'image/png' },
      { url: '/brand/favicon-16.png?v=2', sizes: '16x16', type: 'image/png' },
      { url: '/brand/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/brand/apple-touch-icon.png?v=2',
  },
  openGraph: {
    title: 'Hyderabad IAS Academy',
    description:
      'Institute for Civil Aspirants — IAS | IPS | IFS. Since 2022 · Surviba Towers, S.R. Nagar & Knowledge Park, Hyderabad.',
    images: ['/brand/logo.png'],
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: '#381818',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${sans.variable} ${mono.variable} min-h-screen bg-background font-sans text-foreground`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
