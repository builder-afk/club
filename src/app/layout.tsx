import type { Metadata } from 'next';
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Serif_Devanagari } from 'next/font/google';
import './globals.css';
import { STORE_DATA } from '@/data/business';
import { StoreProvider } from '@/context/StoreContext';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const notoDevanagari = Noto_Serif_Devanagari({
  weight: ['400', '600', '700'],
  subsets: ['devanagari'],
  variable: '--font-devanagari',
  display: 'swap',
  preload: false, // large and rarely used: fetch only when Hindi text renders
});

export const metadata: Metadata = {
  title: 'Clubhouse | Premium Fashion Store',
  description:
    'Explore curated clothing collections at Clubhouse. Discover contemporary styles, festive ethnic wear, menswear, kids collection and quality fashion for your next look.',
  keywords: [
    'Clubhouse',
    'Clothing store',
    'Streetwear',
    'Graphic tees',
    'Menswear',
    'Womenswear',
  ],
  authors: [{ name: 'Clubhouse' }],
  openGraph: {
    title: 'Clubhouse | Find Your Next Look',
    description:
      'Discover contemporary styles, timeless essentials and fresh collections at Clubhouse.',
    url: 'https://clubhouse.com',
    siteName: 'Clubhouse',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Clubhouse - Premium Fashion Retail',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://clubhouse.com',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ClothingStore', 'Store'],
    name: STORE_DATA.name,
    alternateName: STORE_DATA.hindiName,
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop',
    telephone: STORE_DATA.phone,
    url: 'https://clubhouse.com',
    priceRange: '₹₹ - ₹₹₹',
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '10:30',
        closes: '21:30',
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${notoDevanagari.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FAF8F5] text-[#131B17] antialiased selection:bg-[#144A37] selection:text-white">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
