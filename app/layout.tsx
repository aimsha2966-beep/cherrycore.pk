import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Providers from '@/context/Providers';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CherryCore.pk | Soft Girl Essentials Delivered Across Pakistan',
  description: 'Shop cute jewelry, hair accessories, beauty products, press-on nails & more. Affordable soft girl essentials delivered across Pakistan.',
  keywords: ['cherry core', 'soft girl', 'accessories', 'pakistan', 'jewelry', 'nails'],
  authors: [{ name: 'CherryCore.pk' }],
  openGraph: {
    images: [
      {
        url: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [
      {
        url: 'https://images.pexels.com/photos/1630344/pexels-photo-1630344.jpeg',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          <Header />
          {children}
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}
