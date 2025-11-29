// Root Layout

import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { Analytics } from '@vercel/analytics/react';
import { ErrorBoundary } from '@/components/error/ErrorBoundary';
import SuspenseWrapper from '@/components/ui/SuspenseWrapper';

export const metadata = {
  title: 'CARIVA - Premium Car Marketplace | Belanja Mobil Berkualitas',
  description: 'Drive Your Dream, Trust CARIVA. Belanja mobil berkualitas dengan inspeksi 175 titik, garansi 1 tahun, dan harga transparan.',
  keywords: 'jual beli mobil, mobil bekas, mobil baru, marketplace mobil, inspeksi mobil, garansi mobil',
  authors: [{ name: 'CARIVA' }],
  creator: 'CARIVA',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://cariva.id',
    siteName: 'CARIVA',
    title: 'CARIVA - Premium Car Marketplace',
    description: 'Belanja mobil berkualitas dengan inspeksi menyeluruh dan garansi terpercaya',
    images: [
      {
        url: 'https://res.cloudinary.com/cariva/image/upload/v1/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'CARIVA - Premium Car Marketplace',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CARIVA - Premium Car Marketplace',
    description: 'Belanja mobil berkualitas dengan inspeksi dan garansi terpercaya',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body>
        <ErrorBoundary>
          <SuspenseWrapper>
            <Header />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
            <Analytics />
          </SuspenseWrapper>
        </ErrorBoundary>
      </body>
    </html>
  );
}

