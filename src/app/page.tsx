import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { MobileBottomBar } from '@/components/layout/MobileBottomBar';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/layout/CustomCursor';
import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { BrutalistDesignShowcase } from '@/components/sections/BrutalistDesignShowcase';
import { ShopByCategory } from '@/components/sections/ShopByCategory';
import { BrandsInSpotlight } from '@/components/sections/BrandsInSpotlight';
import { MatchTheMood } from '@/components/sections/MatchTheMood';
import { DigitalLookbook } from '@/components/sections/DigitalLookbook';
import { EditorialPhilosophy } from '@/components/sections/EditorialPhilosophy';
import { PriceConfidence } from '@/components/sections/PriceConfidence';
import { FinalCTA } from '@/components/sections/FinalCTA';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-900 selection:bg-neutral-900 selection:text-white relative">
      {/* Subtle Desktop Custom Cursor */}
      <CustomCursor />

      {/* 01. Announcement Bar */}
      <AnnouncementBar />

      {/* 02. Sticky Navbar with Mobile Menu */}
      <Navbar />

      <main className="flex-grow">
        {/* 03. Hero Section ("Find Your Next Look.") */}
        <Hero />

        {/* 04. Trust & Signals Strip */}
        <TrustStrip />

        {/* 05. Asymmetrical 1990s Brutalist Design Atelier (Infinity Loop) */}
        <BrutalistDesignShowcase />

        {/* 06. Shop by Category (Floating Studio Apparel Cutouts) */}
        <ShopByCategory />

        {/* 06b. Brands in Spotlight (Horizontally Scrollable Brand Cards) */}
        <BrandsInSpotlight />

        {/* 07. Match The Mood (Auto-Sliding 2.5s Motion Loop) */}
        <MatchTheMood />

        {/* 08. Signature Digital Lookbook (Alternating Magazine Spreads) */}
        <DigitalLookbook />

        {/* 09. Editorial Philosophy ("Wear What Feels Like You.") */}
        <EditorialPhilosophy />

        {/* 10. Price & Value Confidence ("Know What You're Looking For.") */}
        <PriceConfidence />

        {/* 11. Final CTA ("Your Next Look Is Waiting. See it. Feel it. Make it yours.") */}
        <FinalCTA />
      </main>

      {/* 17. Deep Charcoal Luxury Footer */}
      <Footer />

      {/* 18. Mobile Sticky Conversion Bar [Shop] [Call] [WhatsApp] */}
      <MobileBottomBar />
    </div>
  );
}
