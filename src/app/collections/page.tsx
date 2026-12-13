'use client';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Heart,
  X,
  SlidersHorizontal,
  Check,
  RotateCcw,
} from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { LookViewerHero } from '@/components/sections/LookViewerHero';
import { Footer } from '@/components/layout/Footer';
import { ProductImage } from '@/components/ui/ProductImage';
import { getProductPriceInfo } from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Product } from '@/types';
import { BRANDS } from '@/data/brands';
import { MENS_PRODUCTS, MENS_BRANDS } from '@/data/mensProducts';

const ALL_COLLECTION_BRANDS = [
  'Manyavar',
  'Peter England',
  'Raymond',
  'FabIndia',
  'Biba',
  'W for Woman',
  'Aurelia',
  'Blackberrys',
  'Louis Philippe',
  'Allen Solly',
  'Van Heusen',
  'Park Avenue',
  "Levi's",
  'Spykar',
  'Mufti',
  'JUGRRNAUTS MIRACLE',
  'ODD AFFAIR',
  'DRAVOX',
  'Vasukay',
  'Beyond The Sugar',
  'Singaarz by Kavya',
  'Action Replay',
  'Jeengar',
  'anushë pirani',
  'Roots Essentials',
  'OMAANA',
  'CASORRO',
  'Flying Machine',
  'U.S. Polo Assn.',
  'Clubhouse Atelier',
];

const COLLECTION_COLORS = [
  { name: 'Black', hex: '#111111' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Beige', hex: '#D4C4A8' },
  { name: 'Blue', hex: '#1E3A8A' },
  { name: 'Maroon', hex: '#7B2638' },
  { name: 'Green', hex: '#2E8B57' },
  { name: 'Charcoal', hex: '#374151' },
  { name: 'Brown', hex: '#78350F' },
  { name: 'Ochre Gold', hex: '#B89A68' },
  { name: 'Pink', hex: '#F472B6' },
];

const COLLECTION_MORE_COLORS = [
  { name: 'Rust', hex: '#C2410C' },
  { name: 'Purple', hex: '#7E22CE' },
  { name: 'Silver', hex: '#D1D5DB' },
  { name: 'Teal', hex: '#0D9488' },
  { name: 'Almond', hex: '#EED9C4' },
  { name: 'Bandana', hex: '#8B0000' },
  { name: 'Olive', hex: '#556B2F' },
  { name: 'Yellow', hex: '#EAB308' },
];

function getProductBrandName(product: Product): string {
  if (product.brand) {
    const found = BRANDS.find(
      (b) => b.slug.toLowerCase() === product.brand?.toLowerCase()
    );
    if (found) return found.name;
    const matchCollBrand = ALL_COLLECTION_BRANDS.find(
      (cb) => cb.toLowerCase() === product.brand?.toLowerCase()
    );
    if (matchCollBrand) return matchCollBrand;
    return product.brand
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join(' ');
  }
  const nameLower = product.name.toLowerCase();
  for (const b of ALL_COLLECTION_BRANDS) {
    if (nameLower.includes(b.toLowerCase())) return b;
  }
  return 'Clubhouse';
}

type ReadableParams = Pick<URLSearchParams, 'get'>;

const NO_PARAMS: ReadableParams = new URLSearchParams();

function CollectionsWithParams() {
  return <CollectionsView searchParams={useSearchParams()} />;
}

function CollectionsView({ searchParams }: { searchParams: ReadableParams }) {
  const { products } = useStore();

  // Initial params
  const initialBrand = searchParams.get('brand');
  const initialCategory = searchParams.get('category');
  const initialDept = searchParams.get('dept');
  const initialSearch = searchParams.get('search') || '';

  // State matching Menswear exactly
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    initialBrand ? [initialBrand] : []
  );
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'latest' | 'price-low' | 'price-high'>('latest');
  const [searchQuery, setSearchQuery] = useState<string>(initialSearch);
  const [showAllColors, setShowAllColors] = useState<boolean>(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync initial query params
  useEffect(() => {
    const brand = searchParams.get('brand');
    if (brand) {
      const found = ALL_COLLECTION_BRANDS.find(
        (b) => b.toLowerCase() === brand.toLowerCase() || b.toLowerCase().replace(/[^a-z0-9]/g, '') === brand.toLowerCase().replace(/[^a-z0-9]/g, '')
      );
      if (found && !selectedBrands.includes(found)) {
        setSelectedBrands([found]);
      }
    }
    const search = searchParams.get('search');
    if (search) setSearchQuery(search);
  }, [searchParams]);

  // Load wishlist and cart count
  useEffect(() => {
    try {
      const savedWishlist =
        localStorage.getItem('copdrop_wishlist') ||
        localStorage.getItem('clubhouse_wishlist');
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {}
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setWishlist((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem('copdrop_wishlist', JSON.stringify(next));
        localStorage.setItem('clubhouse_wishlist', JSON.stringify(next));
      } catch {}
      showToast(exists ? 'Removed from Wishlist' : 'Added to Wishlist');
      return next;
    });
  };

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedColors([]);
    setSearchQuery('');
    setSortBy('latest');
  };

  const hasActiveFilters =
    selectedBrands.length > 0 ||
    selectedColors.length > 0 ||
    searchQuery.trim().length > 0;

  // Adapt MENS_PRODUCTS into Product interface to provide full store catalogue
  const allStoreProducts = useMemo(() => {
    const adaptedMens: Product[] = MENS_PRODUCTS.map((m) => ({
      id: m.id,
      name: m.name,
      category: 'men',
      categoryLabel: 'Menswear & Streetwear',
      gender: 'men',
      collection: 'Streetwear & Indie Drops',
      price: m.price,
      originalPrice: m.originalPrice,
      discountPercent: m.discountPercent,
      description: m.description || '',
      details: [],
      fabric: 'Combed Cotton / Linen Blend',
      fit: 'Relaxed Fit',
      sizes: m.sizes,
      colors: [{ name: m.color, hex: m.colorHex || '#111111' }],
      images: [m.image, m.secondaryImage || m.image],
      inStockNotice: 'In Stock',
      brand: m.brand,
      featured: m.isNew,
      newArrival: m.isNew,
    }));

    return [...products, ...adaptedMens];
  }, [products]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return allStoreProducts
      .filter((product) => {
        const brand = getProductBrandName(product);

        // URL category/dept filter support
        if (initialCategory || initialDept) {
          const filterTerm = (initialCategory || initialDept || '').toLowerCase();
          if (filterTerm === 'women' && product.gender !== 'women') return false;
          if (filterTerm === 'men' && product.gender !== 'men') return false;
          if (filterTerm === 'kids' && product.category !== 'kids') return false;
          if (filterTerm === 'ethnic' && product.category !== 'ethnic') return false;
        }

        // Brand filter
        if (selectedBrands.length > 0) {
          const matches = selectedBrands.some(
            (b) =>
              b.toLowerCase() === brand.toLowerCase() ||
              brand.toLowerCase().includes(b.toLowerCase()) ||
              b.toLowerCase().includes(brand.toLowerCase())
          );
          if (!matches) return false;
        }

        // Color filter
        if (selectedColors.length > 0) {
          const productColorNames = (product.colors || []).map((c) =>
            c.name.toLowerCase()
          );
          const nameLower = product.name.toLowerCase();
          const descLower = product.description.toLowerCase();
          const matchesColor = selectedColors.some((c) => {
            const cLower = c.toLowerCase();
            return (
              productColorNames.some(
                (pcn) => pcn.includes(cLower) || cLower.includes(pcn)
              ) ||
              nameLower.includes(cLower.split('/')[0].trim().toLowerCase()) ||
              descLower.includes(cLower.split('/')[0].trim().toLowerCase())
            );
          });
          if (!matchesColor) return false;
        }

        // Search filter
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = product.name.toLowerCase().includes(q);
          const matchBrand = brand.toLowerCase().includes(q);
          const matchCategory = product.categoryLabel?.toLowerCase().includes(q);
          const matchTag = (product.tag || '').toLowerCase().includes(q);
          if (!matchName && !matchBrand && !matchCategory && !matchTag) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const priceA = getProductPriceInfo(a);
        const priceB = getProductPriceInfo(b);
        if (sortBy === 'price-low') return priceA.price - priceB.price;
        if (sortBy === 'price-high') return priceB.price - priceA.price;
        return 0; // Latest
      });
  }, [allStoreProducts, initialCategory, initialDept, selectedBrands, selectedColors, searchQuery, sortBy]);

  const displayedColors = showAllColors
    ? [...COLLECTION_COLORS, ...COLLECTION_MORE_COLORS]
    : COLLECTION_COLORS;

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased flex flex-col selection:bg-neutral-900 selection:text-white">
      {/* 01. Clubhouse Announcement Bar */}
      <AnnouncementBar />

      {/* 02. Clubhouse Top Navbar */}
      <Navbar />

      {/* Interactive look viewer */}
      <LookViewerHero />

      {/* 3. BREADCRUMB & MOBILE FILTER ROW */}
      <div className="max-w-[1720px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 pb-2 flex items-center justify-between">
        <nav className="text-xs text-neutral-500 flex items-center gap-1.5 font-normal">
          <Link href="/" className="hover:text-neutral-900 transition-colors">
            Home
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-medium">Collections</span>
        </nav>

        {/* Mobile filter trigger button */}
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 border border-neutral-200 rounded-full text-xs font-medium text-neutral-800 hover:border-black transition-colors"
          aria-label="Open Filters"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Filters ({selectedBrands.length + selectedColors.length})</span>
        </button>
      </div>

      {/* 4. MAIN 3-COLUMN CONTENT */}
      <main className="max-w-[1720px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 flex-1">
        <div className="flex items-start gap-8 lg:gap-10">
          {/* =========================================
              LEFT SIDEBAR: Brands ONLY
             ========================================= */}
          <aside className="w-48 lg:w-52 shrink-0 hidden md:block select-none">
            {/* Brands Section */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-semibold text-sm text-neutral-900 tracking-tight">
                  Brands
                </h3>
                {selectedBrands.length > 0 && (
                  <button
                    onClick={() => setSelectedBrands([])}
                    className="text-[11px] text-neutral-400 hover:text-black underline cursor-pointer"
                  >
                    Clear ({selectedBrands.length})
                  </button>
                )}
              </div>
              <div className="max-h-[70vh] overflow-y-auto pr-2 space-y-1.5 scrollbar-thin scrollbar-thumb-neutral-200">
                {ALL_COLLECTION_BRANDS.map((brand) => {
                  const isSelected = selectedBrands.includes(brand);
                  return (
                    <div key={brand}>
                      <button
                        onClick={() => toggleBrand(brand)}
                        className={`text-[12px] text-left w-full transition-colors leading-tight py-0.5 cursor-pointer flex items-center justify-between group ${
                          isSelected
                            ? 'text-black font-semibold'
                            : 'text-neutral-600 hover:text-black'
                        }`}
                      >
                        <span className="truncate">{brand}</span>
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* =========================================
              CENTER: 4-Column Product Grid
             ========================================= */}
          <section className="flex-1 min-w-0">
            {/* Active Filters Bar if any */}
            {hasActiveFilters && (
              <div className="mb-4 pb-3 border-b border-neutral-100 flex flex-wrap items-center gap-2">
                <span className="text-xs text-neutral-400 font-medium mr-1">
                  Active Filters:
                </span>
                {selectedBrands.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-neutral-100 text-neutral-800"
                  >
                    {b}
                    <button onClick={() => toggleBrand(b)} className="hover:text-black">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {selectedColors.map((c) => (
                  <span
                    key={c}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-neutral-100 text-neutral-800"
                  >
                    Color: {c}
                    <button onClick={() => toggleColor(c)} className="hover:text-black">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs bg-neutral-100 text-neutral-800">
                    Search: "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="hover:text-black">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-neutral-500 hover:text-black underline ml-2 cursor-pointer font-medium"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="py-24 text-center">
                <p className="text-sm font-semibold text-neutral-900 mb-1">
                  No drops found matching your criteria.
                </p>
                <p className="text-xs text-neutral-500 mb-4">
                  Try adjusting your brand or color filters.
                </p>
                <button
                  onClick={clearAllFilters}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white text-xs font-semibold rounded-full hover:bg-neutral-800 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset all filters
                </button>
              </div>
            ) : (
              /* 4-COLUMN PRODUCT GRID */
              <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
                {filteredProducts.map((product, index) => {
                  const isFavorited = wishlist.includes(product.id);
                  const priceInfo = getProductPriceInfo(product);
                  const brand = getProductBrandName(product);
                  const defaultImg = product.images?.[0] || '/photo/photo-04-gullyside.jpeg';

                  return (
                    <Link
                      key={product.id}
                      href={`/product/${product.id}`}
                      className="group flex flex-col"
                    >
                      {/* CARD IMAGE CONTAINER */}
                      <div className="relative aspect-square w-full rounded-2xl bg-[#f5f5f5] overflow-hidden flex items-center justify-center p-3 sm:p-5 transition-transform duration-300 ease-out group-hover:bg-[#efefef]">
                        {/* Discount Badge */}
                        {priceInfo.discountPercent > 0 && (
                          <div className="absolute top-3 left-3 z-10">
                            <span className="bg-white/95 backdrop-blur-xs text-[10px] sm:text-[11px] font-semibold text-neutral-900 px-2 sm:px-2.5 py-0.5 rounded-full shadow-2xs border border-neutral-200/40">
                              {priceInfo.discountPercent}% OFF
                            </span>
                          </div>
                        )}

                        {/* Wishlist Heart Button */}
                        <button
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className="absolute top-3 right-3 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center border border-neutral-200/60 shadow-2xs transition-transform active:scale-90 cursor-pointer"
                          aria-label="Add to wishlist"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
                              isFavorited
                                ? 'fill-red-600 text-red-600'
                                : 'text-neutral-700 hover:text-black'
                            }`}
                          />
                        </button>

                        {/* Product Image */}
                        <div className="relative w-full h-full flex items-center justify-center">
                          <ProductImage
                            src={defaultImg}
                            alt={product.name}
                            sizes="(max-width: 1024px) 50vw, 25vw"
                            eager={index < 4}
                            className="transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                        </div>
                      </div>

                      {/* CARD META DETAILS */}
                      <div className="pt-2.5 px-0.5 flex flex-col">
                        <span className="text-[10px] sm:text-[11px] font-semibold text-neutral-400 tracking-wider uppercase truncate">
                          {brand}
                        </span>
                        <h4 className="text-xs sm:text-[13px] font-medium text-neutral-900 truncate mt-0.5 group-hover:text-black transition-colors">
                          {product.name}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs sm:text-[13px] font-semibold text-neutral-900">
                            ₹{priceInfo.price.toLocaleString('en-IN')}
                          </span>
                          {priceInfo.originalPrice && priceInfo.originalPrice > priceInfo.price && (
                            <span className="text-[11px] sm:text-xs text-neutral-400 line-through">
                              ₹{priceInfo.originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>

          {/* =========================================
              RIGHT SIDEBAR: Sort & Colors
             ========================================= */}
          <aside className="w-36 lg:w-44 shrink-0 hidden lg:block select-none">
            {/* Sort Section */}
            <div className="mb-6">
              <h3 className="font-semibold text-sm text-neutral-900 tracking-tight mb-2.5">
                Sort
              </h3>
              <ul className="space-y-1.5">
                <li>
                  <button
                    onClick={() => setSortBy('latest')}
                    className={`text-[13px] text-left w-full transition-colors cursor-pointer ${
                      sortBy === 'latest'
                        ? 'text-black font-semibold underline underline-offset-4'
                        : 'text-neutral-600 hover:text-black'
                    }`}
                  >
                    Latest arrivals
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSortBy('price-low')}
                    className={`text-[13px] text-left w-full transition-colors cursor-pointer ${
                      sortBy === 'price-low'
                        ? 'text-black font-semibold underline underline-offset-4'
                        : 'text-neutral-600 hover:text-black'
                    }`}
                  >
                    Price: Low to high
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setSortBy('price-high')}
                    className={`text-[13px] text-left w-full transition-colors cursor-pointer ${
                      sortBy === 'price-high'
                        ? 'text-black font-semibold underline underline-offset-4'
                        : 'text-neutral-600 hover:text-black'
                    }`}
                  >
                    Price: High to low
                  </button>
                </li>
              </ul>
            </div>

            <div className="border-b border-neutral-200 my-4" />

            {/* Colors Section */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="font-semibold text-sm text-neutral-900 tracking-tight">
                  Colors
                </h3>
                {selectedColors.length > 0 && (
                  <button
                    onClick={() => setSelectedColors([])}
                    className="text-[11px] text-neutral-400 hover:text-black underline cursor-pointer"
                  >
                    Clear ({selectedColors.length})
                  </button>
                )}
              </div>
              <ul className="space-y-1.5">
                {displayedColors.map((col) => {
                  const isChecked = selectedColors.includes(col.name);
                  return (
                    <li key={col.name}>
                      <button
                        onClick={() => toggleColor(col.name)}
                        className={`text-[12px] text-left w-full transition-colors cursor-pointer flex items-center justify-between group ${
                          isChecked
                            ? 'text-black font-semibold'
                            : 'text-neutral-600 hover:text-black'
                        }`}
                      >
                        <span className="truncate">{col.name}</span>
                        {isChecked && (
                          <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0" />
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              {/* More colors toggle button */}
              <button
                onClick={() => setShowAllColors(!showAllColors)}
                className="mt-3 text-[12px] font-medium text-neutral-500 hover:text-black underline underline-offset-2 cursor-pointer transition-colors block"
              >
                {showAllColors ? '− Show less' : `+ ${COLLECTION_MORE_COLORS.length} more`}
              </button>
            </div>
          </aside>
        </div>
      </main>


      {/* MOBILE FILTERS SLIDE-OVER DRAWER */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-fade-in"
          onClick={() => setMobileFilterOpen(false)}
        >
          <div
            className="w-4/5 max-w-sm h-full bg-white p-6 flex flex-col justify-between overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-6">
                <span className="font-bold text-sm uppercase tracking-wider">
                  Filters & Sort
                </span>
                <button
                  onClick={() => setMobileFilterOpen(false)}
                  className="p-1 hover:bg-neutral-100 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Sort in mobile */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  Sort
                </h4>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setSortBy('latest')}
                    className={`text-xs text-left py-1 ${
                      sortBy === 'latest' ? 'font-bold underline' : 'text-neutral-700'
                    }`}
                  >
                    Latest arrivals
                  </button>
                  <button
                    onClick={() => setSortBy('price-low')}
                    className={`text-xs text-left py-1 ${
                      sortBy === 'price-low' ? 'font-bold underline' : 'text-neutral-700'
                    }`}
                  >
                    Price: Low to high
                  </button>
                  <button
                    onClick={() => setSortBy('price-high')}
                    className={`text-xs text-left py-1 ${
                      sortBy === 'price-high' ? 'font-bold underline' : 'text-neutral-700'
                    }`}
                  >
                    Price: High to low
                  </button>
                </div>
              </div>

              {/* Brands in mobile */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  Brands
                </h4>
                <div className="max-h-48 overflow-y-auto space-y-1.5 pr-2">
                  {ALL_COLLECTION_BRANDS.map((b) => (
                    <button
                      key={b}
                      onClick={() => toggleBrand(b)}
                      className={`text-xs w-full text-left py-0.5 flex justify-between ${
                        selectedBrands.includes(b)
                          ? 'font-bold text-black'
                          : 'text-neutral-600'
                      }`}
                    >
                      <span>{b}</span>
                      {selectedBrands.includes(b) && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors in mobile */}
              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 mb-2">
                  Colors
                </h4>
                <div className="max-h-40 overflow-y-auto space-y-1.5 pr-2">
                  {[...COLLECTION_COLORS, ...COLLECTION_MORE_COLORS].map((c) => (
                    <button
                      key={c.name}
                      onClick={() => toggleColor(c.name)}
                      className={`text-xs w-full text-left py-0.5 flex justify-between ${
                        selectedColors.includes(c.name)
                          ? 'font-bold text-black'
                          : 'text-neutral-600'
                      }`}
                    >
                      <span>{c.name}</span>
                      {selectedColors.includes(c.name) && (
                        <Check className="w-3.5 h-3.5" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 flex gap-2">
              <button
                onClick={clearAllFilters}
                className="flex-1 py-2.5 border border-neutral-300 rounded-full text-xs font-medium"
              >
                Reset
              </button>
              <button
                onClick={() => setMobileFilterOpen(false)}
                className="flex-1 py-2.5 bg-black text-white rounded-full text-xs font-medium"
              >
                Apply ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-xl animate-fade-in flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default function CollectionsPage() {
  return (
    // useSearchParams can't be prerendered, so the static HTML ships the
    // unfiltered catalogue instead of a blank page until JS loads.
    <Suspense fallback={<CollectionsView searchParams={NO_PARAMS} />}>
      <CollectionsWithParams />
    </Suspense>
  );
}
