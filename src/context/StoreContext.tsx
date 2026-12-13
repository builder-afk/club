'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { Product, StoreInfo, Lead } from '@/types';
import { PRODUCTS } from '@/data/products';
import { STORE_DATA } from '@/data/business';
import { getBrowserSupabase } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { SELLER_PRODUCT_SELECT, toStoreProduct, type SellerProductRow } from '@/lib/sellerProducts';

const DEFAULT_ANNOUNCEMENTS = [
  'Visit Our Showroom',
  '30 Days Easy Exchange & Store Fitting',
  '100% Zero Color-Bleed Tested Fabrics',
  'Book In-Store Trials on WhatsApp',
];

const INITIAL_LEADS: Lead[] = [
  {
    id: 'lead-01',
    type: 'inquiry',
    name: 'Pooja Agarwal',
    contact: '+91 98390 12345',
    message: 'Inquiring about the YUXUS Blaze Linen Wide-Leg Pants in size L.',
    productName: 'YUXUS Blaze Linen Wide-Leg Pants',
    productId: 'prod-01',
    createdAt: '2026-09-02 14:30',
    status: 'new',
  },
  {
    id: 'lead-02',
    type: 'trial',
    name: 'Vikram Mehrotra',
    contact: '+91 94150 67890',
    message: 'Booking fitting trial for Pure Linen Mandarin Shirt and Nehru jacket this Saturday.',
    productName: 'Endless Hustle Longsleeve Tee',
    productId: 'prod-02',
    createdAt: '2026-09-01 11:15',
    status: 'contacted',
  },
  {
    id: 'lead-03',
    type: 'newsletter',
    contact: 'ananya.s@gmail.com',
    createdAt: '2026-08-31 18:45',
    status: 'completed',
  },
];

interface StoreContextType {
  /** Every product on sale: the store's own plus approved seller listings. */
  products: Product[];
  /** Only the store's own products, which the admin page edits. */
  storeProducts: Product[];
  /** True once approved seller listings have loaded (or there are none to load). */
  sellersLoaded: boolean;
  announcements: string[];
  storeInfo: StoreInfo;
  leads: Lead[];
  isHydrated: boolean;
  adminUsername: string;
  adminPasswordHash: string;
  // Product actions
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  toggleStock: (id: string) => void;
  toggleFeatured: (id: string) => void;
  // Announcement actions
  updateAnnouncements: (items: string[]) => void;
  addAnnouncement: (item: string) => void;
  deleteAnnouncement: (index: number) => void;
  // Store info actions
  updateStoreInfo: (updates: Partial<StoreInfo>) => void;
  // Lead actions
  addLead: (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => void;
  updateLeadStatus: (id: string, status: 'new' | 'contacted' | 'completed') => void;
  deleteLead: (id: string) => void;
  // Admin credentials
  updateAdminCredentials: (username?: string, password?: string) => void;
  verifyAdminPassword: (inputPassword: string) => boolean;
  // Backup & Reset
  resetToDefaults: () => void;
  exportBackup: () => string;
  importBackup: (jsonStr: string) => { success: boolean; error?: string };
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [announcements, setAnnouncements] = useState<string[]>(DEFAULT_ANNOUNCEMENTS);
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(STORE_DATA);
  const [leads, setLeads] = useState<Lead[]>(INITIAL_LEADS);
  const [adminUsername, setAdminUsername] = useState<string>('admin@clubhouse.com');
  const [adminPasswordHash, setAdminPasswordHash] = useState<string>('admin1977');
  const [isHydrated, setIsHydrated] = useState(false);
  const [sellerProducts, setSellerProducts] = useState<Product[]>([]);
  // With Supabase not set up there are no seller listings to wait for.
  const [sellersLoaded, setSellersLoaded] = useState(!isSupabaseConfigured);

  // Approved products listed by business accounts.
  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    let cancelled = false;
    supabase
      .from('seller_products')
      .select(SELLER_PRODUCT_SELECT)
      .eq('status', 'approved')
      .order('created_at', { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error) console.warn('Could not load seller products', error.message);
        setSellerProducts(((data ?? []) as SellerProductRow[]).map(toStoreProduct));
        setSellersLoaded(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const allProducts = useMemo(() => [...products, ...sellerProducts], [products, sellerProducts]);

  // Load persisted state on client mount
  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem('clubhouse_products');
      if (savedProducts) {
        setProducts(JSON.parse(savedProducts));
      }

      const savedAnnouncements = localStorage.getItem('clubhouse_announcements');
      if (savedAnnouncements) {
        setAnnouncements(JSON.parse(savedAnnouncements));
      }

      const savedStoreInfo = localStorage.getItem('clubhouse_store_info');
      if (savedStoreInfo) {
        setStoreInfo(JSON.parse(savedStoreInfo));
      }

      const savedLeads = localStorage.getItem('clubhouse_leads');
      if (savedLeads) {
        setLeads(JSON.parse(savedLeads));
      }

      const savedAdminUser = localStorage.getItem('clubhouse_admin_user');
      if (savedAdminUser) {
        setAdminUsername(savedAdminUser);
      }

      const savedAdminPwd = localStorage.getItem('clubhouse_admin_pwd');
      if (savedAdminPwd) {
        setAdminPasswordHash(savedAdminPwd);
      }
    } catch (err) {
      console.warn('Failed to load store data from localStorage', err);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  // Helper to persist products
  const persistProducts = (updated: Product[]) => {
    setProducts(updated);
    try {
      localStorage.setItem('clubhouse_products', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const addProduct = (product: Product) => {
    const updated = [product, ...products];
    persistProducts(updated);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    const updated = products.map((p) => (p.id === id ? { ...p, ...updates } : p));
    persistProducts(updated);
  };

  const deleteProduct = (id: string) => {
    const updated = products.filter((p) => p.id !== id);
    persistProducts(updated);
  };

  const toggleStock = (id: string) => {
    const updated = products.map((p) => {
      if (p.id === id) {
        const isOutOfStock = p.inStockNotice === 'Out of Stock' || p.inStockNotice === '';
        return {
          ...p,
          inStockNotice: isOutOfStock
            ? 'Available in store. WhatsApp for current size availability.'
            : 'Out of Stock',
        };
      }
      return p;
    });
    persistProducts(updated);
  };

  const toggleFeatured = (id: string) => {
    const updated = products.map((p) => (p.id === id ? { ...p, featured: !p.featured } : p));
    persistProducts(updated);
  };

  // Announcements
  const updateAnnouncements = (items: string[]) => {
    setAnnouncements(items);
    try {
      localStorage.setItem('clubhouse_announcements', JSON.stringify(items));
    } catch (e) {
      console.error(e);
    }
  };

  const addAnnouncement = (item: string) => {
    if (!item.trim()) return;
    const updated = [...announcements, item.trim()];
    updateAnnouncements(updated);
  };

  const deleteAnnouncement = (index: number) => {
    const updated = announcements.filter((_, i) => i !== index);
    updateAnnouncements(updated);
  };

  // Store Info
  const updateStoreInfo = (updates: Partial<StoreInfo>) => {
    const updated = { ...storeInfo, ...updates };
    setStoreInfo(updated);
    try {
      localStorage.setItem('clubhouse_store_info', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Leads
  const addLead = (lead: Omit<Lead, 'id' | 'createdAt' | 'status'>) => {
    const now = new Date();
    const formattedDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
      now.getDate()
    ).padStart(2, '0')} ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const newLead: Lead = {
      ...lead,
      id: `lead-${Date.now()}`,
      createdAt: formattedDate,
      status: 'new',
    };
    const updated = [newLead, ...leads];
    setLeads(updated);
    try {
      localStorage.setItem('clubhouse_leads', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const updateLeadStatus = (id: string, status: 'new' | 'contacted' | 'completed') => {
    const updated = leads.map((l) => (l.id === id ? { ...l, status } : l));
    setLeads(updated);
    try {
      localStorage.setItem('clubhouse_leads', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const deleteLead = (id: string) => {
    const updated = leads.filter((l) => l.id !== id);
    setLeads(updated);
    try {
      localStorage.setItem('clubhouse_leads', JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  // Admin credentials
  const updateAdminCredentials = (username?: string, password?: string) => {
    if (username) {
      setAdminUsername(username);
      try {
        localStorage.setItem('clubhouse_admin_user', username);
      } catch (e) {
        console.error(e);
      }
    }
    if (password) {
      setAdminPasswordHash(password);
      try {
        localStorage.setItem('clubhouse_admin_pwd', password);
      } catch (e) {
        console.error(e);
      }
    }
  };

  const verifyAdminPassword = useCallback(
    (inputPassword: string) => {
      return inputPassword === adminPasswordHash;
    },
    [adminPasswordHash]
  );

  // Reset to original data
  const resetToDefaults = () => {
    try {
      localStorage.removeItem('clubhouse_products');
      localStorage.removeItem('clubhouse_announcements');
      localStorage.removeItem('clubhouse_store_info');
      localStorage.removeItem('clubhouse_leads');
      localStorage.removeItem('clubhouse_admin_user');
      localStorage.removeItem('clubhouse_admin_pwd');
    } catch (e) {
      console.error(e);
    }
    setProducts(PRODUCTS);
    setAnnouncements(DEFAULT_ANNOUNCEMENTS);
    setStoreInfo(STORE_DATA);
    setLeads(INITIAL_LEADS);
    setAdminUsername('admin@clubhouse.com');
    setAdminPasswordHash('admin1977');
  };

  // Export JSON backup
  const exportBackup = () => {
    const backupData = {
      version: '1.0.0',
      exportedAt: new Date().toISOString(),
      products,
      announcements,
      storeInfo,
      leads,
    };
    return JSON.stringify(backupData, null, 2);
  };

  // Import JSON backup
  const importBackup = (jsonStr: string) => {
    try {
      const data = JSON.parse(jsonStr);
      if (Array.isArray(data.products)) {
        persistProducts(data.products);
      }
      if (Array.isArray(data.announcements)) {
        updateAnnouncements(data.announcements);
      }
      if (data.storeInfo && typeof data.storeInfo === 'object') {
        updateStoreInfo(data.storeInfo);
      }
      if (Array.isArray(data.leads)) {
        setLeads(data.leads);
        localStorage.setItem('clubhouse_leads', JSON.stringify(data.leads));
      }
      return { success: true };
    } catch (err: unknown) {
      return { success: false, error: err instanceof Error ? err.message : 'Invalid JSON file format' };
    }
  };

  return (
    <StoreContext.Provider
      value={{
        products: allProducts,
        storeProducts: products,
        sellersLoaded,
        announcements,
        storeInfo,
        leads,
        isHydrated,
        adminUsername,
        adminPasswordHash,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleStock,
        toggleFeatured,
        updateAnnouncements,
        addAnnouncement,
        deleteAnnouncement,
        updateStoreInfo,
        addLead,
        updateLeadStatus,
        deleteLead,
        updateAdminCredentials,
        verifyAdminPassword,
        resetToDefaults,
        exportBackup,
        importBackup,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
}
