export interface Product {
  id: string;
  name: string;
  hindiName?: string;
  category: 'women' | 'men' | 'kids' | 'ethnic' | 'western' | 'seasonal' | 'footwear';
  categoryLabel: string;
  gender: 'women' | 'men' | 'kids' | 'unisex';
  collection: string;
  tag?: string;
  priceNote?: string;
  priceEstimate?: string;
  price?: number;
  originalPrice?: number;
  discountPercent?: number;
  description: string;
  details: string[];
  fabric: string;
  fit: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  featured?: boolean;
  newArrival?: boolean;
  season?: string;
  inStockNotice: string;
  brand?: string;
  banner?: string;
  subCategory?: string;
  /** Seller listings: the occasions or styles it suits, e.g. Casual, Festive. */
  moods?: string[];
  /** Seller listings: cut for plus sizes. */
  plusSize?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  itemCountDescription: string;
  image: string;
  featuredLook: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  hindiTitle?: string;
  tagline: string;
  description: string;
  image: string;
  badge?: string;
  lookCount: number;
}

export interface LookbookItem {
  id: string;
  title: string;
  hindiTitle?: string;
  subtitle: string;
  collection: string;
  description: string;
  season: string;
  mainImage: string;
  secondaryImage?: string;
  detailImage?: string;
  stylingNotes: string[];
  featuredProducts: string[];
  accentColor?: string;
}

export interface QualityHotspot {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  xPercent: number;
  yPercent: number;
  iconName: string;
}

export interface StoreInfo {
  name: string;
  legalName: string;
  hindiName: string;
  tagline: string;
  supportingStatement: string;
  address: {
    line1: string;
    area: string;
    subDistrict: string;
    city: string;
    state: string;
    pincode: string;
    formatted: string;
    landmark: string;
  };
  phone: string;
  displayPhone: string;
  whatsappNumber: string;
  openingHours: {
    days: string;
    openTime: string;
    formatted: string;
    timingNotice: string;
  };
}

export interface Lead {
  id: string;
  type: 'newsletter' | 'inquiry' | 'trial' | 'custom';
  name?: string;
  contact: string;
  message?: string;
  productId?: string;
  productName?: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'completed';
}
