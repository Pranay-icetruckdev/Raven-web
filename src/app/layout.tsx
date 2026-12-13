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

export const metadata: Metadata = {
  title: 'Raven — Local-First Pocket LLM for Android | Made by Pranay',
  description:
    'Run open-source GGUF LLMs completely offline on Android. Silent device profiling, curated one-tap downloads, 20-second on-device benchmarks, and streaming llama.cpp inference. M0–M3 MVP available as raven_v1.apk.',
  icons: {
    icon: '/images/raven-icon.png',
    apple: '/images/raven-icon.png',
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
