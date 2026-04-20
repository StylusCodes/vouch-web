// =============================================================================
// Vouch — Root layout
// Wraps the entire application. Sets metadata and loads global providers.
// =============================================================================

import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { Providers } from '@/components/layout/providers';
import { Toaster } from '@/components/ui/sonner';

export const metadata: Metadata = {
  title: {
    default: 'Vouch — Verified Streamer Marketplace',
    template: '%s | Vouch',
  },
  description:
    'The trust layer for crypto casino streaming. Verified affiliate stats, authenticated audiences, mutual reviews.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        <Providers>{children}</Providers>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}