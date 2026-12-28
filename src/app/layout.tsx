import type { Metadata, Viewport } from 'next';
import { Montserrat, Poppins } from 'next/font/google';
import { Toaster } from '@hummingbirdui/react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Reveal } from '@/components/layout/Reveal';
import { StoreProvider } from '@/lib/cart';
import { site } from '@/lib/data';
import './globals.css';

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' });
const montserrat = Montserrat({ subsets: ['latin'], weight: '700', variable: '--font-montserrat', display: 'swap' });

const pageTitle = 'Furniro – Modern Furniture Store';
const pageDescription = 'Explore modern furniture for dining, living and bedroom spaces. Furniro is an illustrative e-commerce website demo designed by YoungXCode Private Limited.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ecommercefurnirodemo-git-yo-fce7ff-youngxcode001-7785s-projects.vercel.app'),
  title: { default: pageTitle, template: `%s – Furniro` },
  description: pageDescription,
  applicationName: 'Furniro',
  openGraph: {
    type: 'website',
    siteName: 'Furniro',
    title: pageTitle,
    description: pageDescription,
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Furniro – Modern Furniture Store by YoungXCode Private Limited' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: pageDescription,
    images: ['/opengraph-image'],
  },
};

export const viewport: Viewport = { themeColor: '#ffffff' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${poppins.variable} ${montserrat.variable}`} suppressHydrationWarning><body className="font-sans" suppressHydrationWarning><StoreProvider><a href="#main" className="sr-only z-50 bg-primary px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Toaster position="bottom-right"/><Reveal/></StoreProvider></body></html>;
}
