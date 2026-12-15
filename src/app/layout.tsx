import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://chandra-events.com'),
  title: 'Chandra Group | Engineering Experiences Since 1949',
  description:
    'Chandra Group shapes event experiences through infrastructure, production and management. Rooted in Tamil Nadu, with a legacy dating back to 1949.',
  keywords: [
    'Event Management',
    'Event Infrastructure',
    'Experience Production',
    'Corporate Events',
    'Product Launches',
    'College Culturals',
    'Award Nights',
    'Cultural Events',
    'Exhibitions',
    'Stage Production',
    'Chandra Group',
  ],
  authors: [{ name: 'Chandra Group' }],
  openGraph: {
    title: 'Chandra Group | Engineering Experiences Since 1949',
    description:
      'Chandra Group shapes event experiences through infrastructure, production and management. Rooted in Tamil Nadu, with a legacy dating back to 1949.',
    url: 'https://chandra-events.com',
    siteName: 'Chandra Group',
    images: [
      {
        url: '/media/hero-poster.webp',
        width: 1920,
        height: 1080,
        alt: 'Chandra Group Event Infrastructure and Experience Production',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chandra Group | Engineering Experiences Since 1949',
    description:
      'Chandra Group shapes event experiences through infrastructure, production and management. Rooted in Tamil Nadu, with a legacy dating back to 1949.',
    images: ['/media/hero-poster.webp'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.ico',
    apple: '/favicon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#070807',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
