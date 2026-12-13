'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, MessageCircle, ArrowRight, Check, RefreshCw } from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { getWhatsAppProductUrl, getWhatsAppGeneralUrl } from '@/data/business';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

export function StyleFinder() {
  const [selectedOccasion, setSelectedOccasion] = useState<string>('festive');
  const [selectedGender, setSelectedGender] = useState<string>('all');

  const occasions = [
    { id: 'festive', label: 'Festive & Puja', desc: 'Diwali, Eid, Rakhi & Celebrations' },
    { id: 'wedding', label: 'Wedding & Reception', desc: 'Sangeet, Barat & Formal Receptions' },
    { id: 'everyday', label: 'Daily Comfort & Linen', desc: 'Breathable Linens & Pure Cottons' },
    { id: 'office', label: 'Office & Workwear', desc: 'Smart Casuals, Kurtis & Structured Shirts' },
    { id: 'casual', label: 'Weekend Outings', desc: 'Flowing Dresses & Relaxed Separates' },
    { id: 'kids', label: 'Kids Celebration', desc: 'Skin-Friendly Festive Miniatures' },
  ];

  const genders = [
    { id: 'all', label: 'All Styles' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'kids', label: 'Kids' },
  ];

  const matchedProducts = PRODUCTS.filter((product) => {
    const matchesGender =
      selectedGender === 'all' || product.gender === selectedGender || (selectedGender === 'kids' && product.category === 'kids');
    const matchesOccasion =
      selectedOccasion === 'festive'
        ? product.collection.includes('Festive') || product.category === 'ethnic'
        : selectedOccasion === 'wedding'
        ? product.collection.includes('Wedding') || product.category === 'ethnic'
        : selectedOccasion === 'everyday'
        ? product.collection.includes('Everyday') || product.fabric.includes('Linen') || product.category === 'western'
        : selectedOccasion === 'office'
        ? product.collection.includes('Office') || product.category === 'men' || product.category === 'western'
        : selectedOccasion === 'kids'
        ? product.category === 'kids'
        : true;

    return matchesGender && matchesOccasion;
  });

  const recommendation = matchedProducts[0] || PRODUCTS[0];

  return (
    <section id="finder" className="py-20 sm:py-28 bg-[#F4EFE6] border-t border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Personalized Discovery"
          title="What Are You Shopping For?"
          hindiTitle="अपनी पसंद का स्टाइल चुनें"
          description="Answer 2 quick questions to immediately preview curated outfits ready for your store visit."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-[#E6DFD3] p-6 sm:p-10 rounded-xs shadow-sm">
          {/* Controls Column (7 cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            {/* Step 1: Occasion */}
            <div>
              <label className="text-xs uppercase tracking-[0.2em] font-bold text-[#144A37] flex items-center gap-1.5 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#144A37] text-white flex items-center justify-center text-[10px]">
                  1
                </span>
                <span>Select Occasion / Vibe</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {occasions.map((occ) => (
                  <button
                    key={occ.id}
                    onClick={() => setSelectedOccasion(occ.id)}
                    className={`p-3 rounded-xs border text-left transition-all cursor-pointer ${
                      selectedOccasion === occ.id
                        ? 'bg-[#144A37] text-white border-[#144A37] shadow-xs'
                        : 'bg-[#FAF8F5] text-[#131B17] border-[#E6DFD3] hover:border-[#C5A059]'
                    }`}
                  >
                    <span className="text-xs font-semibold block">{occ.label}</span>
                    <span
                      className={`text-[10px] block mt-0.5 line-clamp-1 ${
                        selectedOccasion === occ.id ? 'text-[#DFC794]' : 'text-[#828E87]'
                      }`}
                    >
                      {occ.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Department */}
            <div>
              <label className="text-xs uppercase tracking-[0.2em] font-bold text-[#144A37] flex items-center gap-1.5 mb-3">
                <span className="w-5 h-5 rounded-full bg-[#144A37] text-white flex items-center justify-center text-[10px]">
                  2
                </span>
                <span>Department / Fit</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {genders.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setSelectedGender(g.id)}
                    className={`px-4 py-2 text-xs font-semibold rounded-xs border transition-all cursor-pointer ${
                      selectedGender === g.id
                        ? 'bg-[#C5A059] text-[#131B17] border-[#C5A059]'
                        : 'bg-[#FAF8F5] text-[#525D57] border-[#E6DFD3] hover:border-[#131B17]'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* In-store advisory */}
            <div className="p-4 bg-[#FAF8F5] border border-[#E6DFD3] rounded-xs text-xs text-[#525D57]">
              <div className="flex items-center gap-2 text-[#131B17] font-semibold mb-1">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                <span>Immediate Trial in Store</span>
              </div>
              <span>
                These styles are curated for trial in our showroom. Send a WhatsApp note before arriving and our team will have related options ready.
              </span>
            </div>
          </div>

          {/* Curated Recommendation Match (5 cols) */}
          <div className="lg:col-span-5 flex flex-col bg-[#FAF8F5] border border-[#E6DFD3] p-5 sm:p-6 rounded-xs">
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#144A37]">
                Curated Match for You
              </span>
              <span className="text-[11px] text-[#828E87] font-medium">
                {recommendation.collection}
              </span>
            </div>

            {/* Recommendation Image */}
            <div className="relative aspect-[3/4] w-full rounded-xs overflow-hidden bg-[#131B17] shadow-md">
              <Image
                src={recommendation.images[0]}
                alt={recommendation.name}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top"
              />
              <div className="absolute top-3 left-3">
                <span className="text-[10px] uppercase tracking-wider bg-black/60 backdrop-blur-xs text-white px-2.5 py-1 rounded-xs">
                  {recommendation.categoryLabel}
                </span>
              </div>
            </div>

            {/* Title and Specs */}
            <h4 className="text-lg sm:text-xl font-serif-editorial font-normal text-[#131B17] mt-3 line-clamp-1">
              {recommendation.name}
            </h4>
            <p className="text-xs text-[#525D57] line-clamp-2 mt-1 font-light">
              {recommendation.description}
            </p>

            <div className="mt-4 pt-3 border-t border-[#E6DFD3] flex flex-col gap-2">
              <a
                href={getWhatsAppProductUrl(
                  recommendation.name,
                  recommendation.categoryLabel,
                  recommendation.sizes[0]
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs uppercase tracking-wider font-semibold py-3 rounded-xs transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                Ask About This Look
              </a>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
