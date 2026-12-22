import type { Metadata } from 'next';
import { Figtree, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { getCmsBundle } from '@/lib/cms';

const figtree = Figtree({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-figtree',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = await getCmsBundle();
  return {
    title: settings.seo_title,
    description: settings.seo_description,
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${figtree.variable} ${instrumentSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
