import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import Header from '@/components/Header';
import AnnouncementBar from '@/components/AnnouncementBar';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import SearchOverlay from '@/components/SearchOverlay';

export const metadata: Metadata = {
  title: 'SOLID RACKS — Elite Streetwear & Urban Fashion',
  description:
    'Premium streetwear and urban fashion for men and women. Discover modern essentials, bold silhouettes, and everyday pieces that define your style.',
  icons: {
    icon: [
      {
        url: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 48 48%22><rect width=%2248%22 height=%2248%22 fill=%22%23080808%22/><text x=%228%22 y=%2232%22 font-family=%22sans-serif%22 font-weight=%22bold%22 font-size=%2228%22 fill=%22white%22>S</text><text x=%2224%22 y=%2238%22 font-family=%22cursive%22 font-size=%2230%22 fill=%22%23C6A15B%22>R</text></svg>',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-jet text-white antialiased">
        <StoreProvider>
          <AnnouncementBar />
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
        </StoreProvider>
      </body>
    </html>
  );
}
