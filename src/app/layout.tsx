import type { Metadata, Viewport } from 'next';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Dudu: the voice-first income & expense tracker', template: '%s | Dudu' },
  description: SITE.description,
  applicationName: 'Dudu',
  keywords: ['voice expense tracker', 'income and expense tracker', 'speak to log expenses', 'voice budgeting app', 'expense tracking app'],
  openGraph: {
    title: 'Dudu: just say it. Dudu keeps the books.',
    description: SITE.description,
    type: 'website',
    siteName: 'Dudu',
  },
  twitter: { card: 'summary_large_image', title: 'Dudu: the voice-first income & expense tracker', description: SITE.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0f0c09',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
