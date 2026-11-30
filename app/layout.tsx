import type { Metadata } from 'next';
import { Fraunces, IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Halstead Group — Permanent Capital Industrial Holding Company',
  description:
    'An independent industrial and infrastructure holding company showcasing its 28-year journey, operating subsidiaries, long-horizon vision, and integrated Content Studio CMS.',
  openGraph: {
    title: 'Halstead Group — Permanent Capital Industrial Holding Company',
    description:
      'An independent industrial and infrastructure holding company showcasing its 28-year journey, operating subsidiaries, long-horizon vision, and integrated Content Studio CMS.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Halstead Group — Permanent Capital Industrial Holding Company',
    description:
      'An independent industrial and infrastructure holding company showcasing its 28-year journey, operating subsidiaries, long-horizon vision, and integrated Content Studio CMS.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
