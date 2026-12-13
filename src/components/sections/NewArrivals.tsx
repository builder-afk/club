'use client';

import React, { useState } from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';
import { Product } from '@/types';
import { PRODUCTS } from '@/data/products';
import { getWhatsAppGeneralUrl } from '@/data/business';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ProductCard } from '@/components/ui/ProductCard';
import { ProductModal } from '@/components/ui/ProductModal';

interface NewArrivalsProps {
  selectedCategoryFilter?: string;
}

export function NewArrivals({ selectedCategoryFilter }: NewArrivalsProps) {
  const [activeTab, setActiveTab] = useState<string>(selectedCategoryFilter || 'all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const tabs = [
    { id: 'all', label: 'All Curations' },
    { id: 'women', label: 'Women' },
    { id: 'men', label: 'Men' },
    { id: 'ethnic', label: 'Ethnic & Festive' },
    { id: 'western', label: 'Western' },
    { id: 'kids', label: 'Kids' },
  ];

  const filteredProducts =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeTab || p.gender === activeTab);

  return (
    <section id="new-arrivals" className="py-16 sm:py-24 bg-[#F4EFE6] border-y border-[#E6DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="New Season Collection"
          title="Just In."
          hindiTitle="नवीनतम परिधान"
          description="Fresh styles worth seeing in person. Every piece is curated for fabric integrity, clean finishing, and comfortable silhouettes."
          badge="Updated Weekly"
        />

        {/* Filter Tabs */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10 sm:mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs uppercase tracking-widest font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#144A37] text-[#FAF8F5] shadow-sm'
                  : 'bg-white text-[#525D57] hover:text-[#131B17] border border-[#E6DFD3] hover:border-[#144A37]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={(prod) => setSelectedProduct(prod)}
            />
          ))}
        </div>

        {/* Bottom Editorial Assistance Box */}
        <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-white border border-[#E6DFD3] rounded-xs flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#144A37]/10 text-[#144A37] flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-serif-editorial text-[#131B17] font-normal">
                Looking for a specific color or custom size?
              </h4>
              <p className="text-xs sm:text-sm text-[#525D57] font-light">
                Our store staff can check realtime in-store racks and assist you directly on WhatsApp.
              </p>
            </div>
          </div>

          <a
            href={getWhatsAppGeneralUrl('Looking for custom size / specific color')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs uppercase tracking-wider font-semibold py-3 px-6 rounded-xs transition-colors shadow-xs shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            Ask Store Team
          </a>
        </div>
      </div>

      {/* Product Quick View Modal */}
      <ProductModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </section>
  );
}
