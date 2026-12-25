import type { Metadata } from 'next';
import { Inter, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_TITLE = 'Raven v3 — Offline AI That Picks the Right Model for Your Phone';
const SITE_DESCRIPTION =
  'Offline-first Android AI assistant made by Pranay. Device-aware model picks, persistent SQLite memory, PDF/DOCX/image chat with on-device OCR, and optional BYOK Gemini & Groq cloud mode.';

export const metadata: Metadata = {
  metadataBase: new URL('https://raven-web.vercel.app'),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  icons: {
    icon: '/images/raven-icon.png',
    apple: '/images/raven-icon.png',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    type: 'website',
    siteName: 'Raven by Pranay',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Raven v3 — Offline AI for Android by Pranay',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-[family-name:var(--font-inter)] antialiased selection:bg-[#b81d2c]/40">
        {children}
      </body>
    </html>
  );
}
