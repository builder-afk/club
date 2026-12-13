'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Lock,
  Unlock,
  Shield,
  Key,
  LogOut,
  Plus,
  Search,
  Edit,
  Trash2,
  X,
  AlertCircle,
  AlertTriangle,
  Eye,
  EyeOff,
  Sparkles,
  Download,
  Upload,
  MessageCircle,
  Mail,
  ArrowUpRight,
  CheckCircle2,
  User,
  TrendingUp,
  Store,
  Sliders,
  Radio,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { Product } from '@/types';

// Preset local photos for easy picking
const LOCAL_PHOTOS = [
  '/photo/photo-01-winter-story.jpeg',
  '/photo/photo-02-collections.jpeg',
  '/photo/photo-03-mardona.jpeg',
  '/photo/photo-04-gullyside.jpeg',
  '/photo/photo-05-instagram.jpeg',
  '/photo/photo-06-linen-yuxus.jpeg',
  '/photo/photo-07-monoic-concrete.jpeg',
  '/photo/photo-08-streetwear-red.jpeg',
  '/photo/photo-09-sail-tee-1.jpeg',
  '/photo/photo-10-sail-tee-2.jpeg',
  '/photo/photo-11-sail-tee.jpeg',
  '/photo/photo-12-fall-to-rise.jpeg',
  '/photo/photo-13-editorial-17.jpeg',
  '/photo/photo-14-editorial-18.jpeg',
  '/photo/photo-15-editorial-19.jpeg',
  '/photo/photo-16-editorial-20.jpeg',
  '/photo/photo-17-merch-design.jpeg',
];

type AdminTab = 'dashboard' | 'products' | 'announcements' | 'store' | 'leads' | 'settings';

export default function AdminPage() {
  const {
    storeProducts: products, // seller listings are reviewed in /dashboard, not here
    announcements,
    storeInfo,
    leads,
    adminUsername,
    adminPasswordHash,
    addProduct,
    updateProduct,
    deleteProduct,
    toggleStock,
    toggleFeatured,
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
  } = useStore();

  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [inputUsername, setInputUsername] = useState('');
  const [inputPassword, setInputPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Check existing session
  useEffect(() => {
    const session = sessionStorage.getItem('clubhouse_admin_session');
    if (session === 'authenticated') {
      setIsAuthenticated(true);
    }
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    const trimmedUser = inputUsername.trim().toLowerCase();
    const targetUser = adminUsername.toLowerCase();

    // Verify username and password
    const isUserValid = trimmedUser === targetUser || trimmedUser === 'admin';
    const isPassValid = verifyAdminPassword(inputPassword);

    if (isUserValid && isPassValid) {
      setIsAuthenticated(true);
      sessionStorage.setItem('clubhouse_admin_session', 'authenticated');
      setInputPassword('');
      setAuthError('');
      triggerToast('Welcome back, Admin!');
    } else {
      setAuthError('Invalid credentials. Please check your username and passkey.');
    }
  };

  const handleFillDemo = () => {
    setInputUsername(adminUsername);
    setInputPassword(adminPasswordHash);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('clubhouse_admin_session');
    triggerToast('Admin session locked.');
  };

  // Product Filter & Search
  const [productSearch, setProductSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState<'all' | 'in-stock' | 'out-of-stock'>('all');

  // Product Modals
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProductId, setDeletingProductId] = useState<string | null>(null);

  // Announcement Input
  const [newAnnouncementText, setNewAnnouncementText] = useState('');

  // Manual Lead Modal
  const [isAddLeadModalOpen, setIsAddLeadModalOpen] = useState(false);
  const [leadFormData, setLeadFormData] = useState({
    name: '',
    contact: '',
    type: 'inquiry' as const,
    message: '',
  });

  // Settings State
  const [newAdminUser, setNewAdminUser] = useState('');
  const [newAdminPwd, setNewAdminPwd] = useState('');
  const [confirmAdminPwd, setConfirmAdminPwd] = useState('');
  const [pwdFeedback, setPwdFeedback] = useState('');
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);

  // Store Ops Form State
  const [storeForm, setStoreForm] = useState({
    phone: '',
    displayPhone: '',
    whatsappNumber: '',
    openingHours: '',
  });

  useEffect(() => {
    if (storeInfo) {
      setStoreForm({
        phone: storeInfo.phone || '',
        displayPhone: storeInfo.displayPhone || '',
        whatsappNumber: storeInfo.whatsappNumber || '',
        openingHours: storeInfo.openingHours?.formatted || '10:30 AM - 9:30 PM (All 7 Days)',
      });
    }
  }, [storeInfo]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
        (p.hindiName && p.hindiName.includes(productSearch)) ||
        p.category.toLowerCase().includes(productSearch.toLowerCase()) ||
        p.collection.toLowerCase().includes(productSearch.toLowerCase()) ||
        (p.fabric && p.fabric.toLowerCase().includes(productSearch.toLowerCase()));

      let matchesCategory = true;
      if (categoryFilter !== 'all') {
        matchesCategory = p.category === categoryFilter || p.gender === categoryFilter;
      }

      let matchesStock = true;
      const isOutOfStock = p.inStockNotice === 'Out of Stock' || p.inStockNotice === '';
      if (stockFilter === 'in-stock') matchesStock = !isOutOfStock;
      if (stockFilter === 'out-of-stock') matchesStock = isOutOfStock;

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [products, productSearch, categoryFilter, stockFilter]);

  // Metrics
  const metrics = useMemo(() => {
    const total = products.length;
    const inStock = products.filter((p) => p.inStockNotice !== 'Out of Stock' && p.inStockNotice !== '').length;
    const outOfStock = total - inStock;
    const featured = products.filter((p) => p.featured).length;
    const newArrivals = products.filter((p) => p.newArrival).length;
    const newLeads = leads.filter((l) => l.status === 'new').length;

    return {
      total,
      inStock,
      outOfStock,
      featured,
      newArrivals,
      newLeads,
    };
  }, [products, leads]);

  // Product Form initial blank
  const [productForm, setProductForm] = useState<Partial<Product>>({
    name: '',
    hindiName: '',
    category: 'ethnic',
    categoryLabel: 'Ethnic & Festive',
    gender: 'women',
    collection: 'The Festive Edit',
    price: 2499,
    originalPrice: 3199,
    discountPercent: 22,
    fabric: 'Pure Silk & Cotton Mulmul Lining',
    fit: 'Regular Tailored Fit',
    sizes: ['S', 'M', 'L', 'XL'],
    tag: 'New Arrival',
    images: ['/photo/photo-06-linen-yuxus.jpeg', '/photo/photo-04-gullyside.jpeg'],
    description: '',
    inStockNotice: 'Available in store. WhatsApp for current size availability.',
    featured: false,
    newArrival: true,
  });

  const openAddModal = () => {
    setProductForm({
      name: '',
      hindiName: '',
      category: 'ethnic',
      categoryLabel: 'Ethnic & Festive',
      gender: 'women',
      collection: 'The Festive Edit',
      price: 2499,
      originalPrice: 3199,
      discountPercent: 22,
      fabric: 'Pure Silk & Cotton Mulmul Lining',
      fit: 'Regular Tailored Fit',
      sizes: ['S', 'M', 'L', 'XL'],
      tag: 'New Arrival',
      images: ['/photo/photo-06-linen-yuxus.jpeg', '/photo/photo-04-gullyside.jpeg'],
      description: 'Exclusive handcrafted garments collection from Clubhouse.',
      inStockNotice: 'Available in store. WhatsApp for current size availability.',
      featured: false,
      newArrival: true,
    });
    setIsAddModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setProductForm({
      ...p,
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name?.trim()) return;

    const price = Number(productForm.price) || 1999;
    const originalPrice = Number(productForm.originalPrice) || price;
    const discount =
      originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        ...productForm,
        price,
        originalPrice,
        discountPercent: discount,
      });
      setEditingProduct(null);
      triggerToast(`Product "${productForm.name}" updated!`);
    } else {
      const newId = `kg-prod-${Date.now()}`;
      const newProduct: Product = {
        id: newId,
        name: productForm.name || 'New Garment',
        hindiName: productForm.hindiName || '',
        category: (productForm.category as Product['category']) || 'ethnic',
        categoryLabel: productForm.categoryLabel || 'Ethnic & Festive',
        gender: (productForm.gender as Product['gender']) || 'women',
        collection: productForm.collection || 'The Festive Edit',
        price,
        originalPrice,
        discountPercent: discount,
        fabric: productForm.fabric || 'Pure Cotton / Silk Blend',
        fit: productForm.fit || 'Regular Fit',
        sizes: productForm.sizes || ['S', 'M', 'L', 'XL'],
        colors: [{ name: 'Classic Gold', hex: '#B89A68' }],
        details: [
          'High density premium yarn composition',
          'Colorfast certified & pre-shrunk',
          'Showroom trial fitting available',
        ],
        images: productForm.images && productForm.images.length > 0 ? productForm.images : ['/photo/photo-01-winter-story.jpeg'],
        description: productForm.description || 'Premium festive styling with tailored comfort.',
        inStockNotice: productForm.inStockNotice || 'Available in store.',
        featured: !!productForm.featured,
        newArrival: !!productForm.newArrival,
        tag: productForm.tag || 'New Arrival',
      };
      addProduct(newProduct);
      setIsAddModalOpen(false);
      triggerToast(`New product "${newProduct.name}" created!`);
    }
  };

  const handleDeleteProduct = () => {
    if (deletingProductId) {
      deleteProduct(deletingProductId);
      setDeletingProductId(null);
      triggerToast('Product deleted from catalog.');
    }
  };

  // Lead Submission
  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadFormData.contact.trim()) return;
    addLead({
      name: leadFormData.name || 'Walk-in / Phone Customer',
      contact: leadFormData.contact.trim(),
      type: leadFormData.type,
      message: leadFormData.message || 'Direct customer inquiry recorded in admin panel.',
    });
    setLeadFormData({ name: '', contact: '', type: 'inquiry', message: '' });
    setIsAddLeadModalOpen(false);
    triggerToast('Customer inquiry recorded!');
  };

  // Password Update
  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setPwdFeedback('');
    if (!newAdminPwd) {
      setPwdFeedback('Please enter a valid passkey.');
      return;
    }
    if (newAdminPwd !== confirmAdminPwd) {
      setPwdFeedback('Passwords do not match. Please recheck.');
      return;
    }
    updateAdminCredentials(newAdminUser.trim() || undefined, newAdminPwd.trim());
    setPwdFeedback('Admin credentials updated successfully!');
    setNewAdminPwd('');
    setConfirmAdminPwd('');
    triggerToast('Security settings updated!');
  };

  // Save Store Ops
  const handleSaveStoreOps = (e: React.FormEvent) => {
    e.preventDefault();
    updateStoreInfo({
      phone: storeForm.phone,
      displayPhone: storeForm.displayPhone,
      whatsappNumber: storeForm.whatsappNumber,
      openingHours: {
        ...storeInfo.openingHours,
        formatted: storeForm.openingHours,
      },
    });
    triggerToast('Store operations updated!');
  };

  // Export / Import
  const handleExport = () => {
    const dataStr = exportBackup();
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `clubhouse-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    triggerToast('Backup JSON downloaded!');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const res = importBackup(content);
      if (res.success) {
        triggerToast('Catalog successfully restored from backup!');
      } else {
        alert(`Failed to import: ${res.error}`);
      }
    };
    reader.readAsText(file);
  };

  // =========================================================================
  // VIEW 1: AUTHENTICATION SHIELD (Light Theme)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F4F4F2] text-neutral-900 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden select-none">
        {/* Subtle Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-neutral-300/40 rounded-full blur-3xl pointer-events-none" />

        {/* Access Restriction Notice Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-neutral-200 text-xs font-mono text-neutral-600 mb-6 shadow-xs">
          <Shield className="w-3.5 h-3.5 text-amber-600" />
          <span>RESTRICTED ACCESS // AUTHORIZED PERSONNEL ONLY</span>
        </div>

        {/* Login Card */}
        <div className="w-full max-w-md bg-white border border-neutral-200 p-8 rounded-sm shadow-xl relative z-10">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center mb-3 text-neutral-900">
              <Lock className="w-5 h-5 text-amber-600" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-950 flex items-center gap-1.5">
              <span>Clubhouse</span>
            </h1>
            <p className="text-xs uppercase tracking-widest text-neutral-500 font-mono mt-1">
              Showroom Admin Portal
            </p>
          </div>

          {authError && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-xs flex items-center gap-2.5 text-xs text-red-700 animate-in fade-in duration-200">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-600 mb-1.5">
                Admin Username / Email
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inputUsername}
                  onChange={(e) => setInputUsername(e.target.value)}
                  placeholder="admin@clubhouse.com"
                  required
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3.5 py-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 focus:bg-white transition-colors"
                />
                <User className="w-4 h-4 text-neutral-400 absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono uppercase tracking-wider text-neutral-600 mb-1.5">
                Security Passkey
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={inputPassword}
                  onChange={(e) => setInputPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3.5 py-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 focus:bg-white transition-colors pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-neutral-400 hover:text-neutral-700 transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs uppercase tracking-wider py-3 rounded-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-[0.99]"
            >
              <Unlock className="w-3.5 h-3.5 text-white" />
              <span>Unlock Admin Panel</span>
            </button>
          </form>

          {/* Quick Access Credentials Box */}
          <div className="mt-8 pt-6 border-t border-neutral-200 bg-neutral-50/80 -mx-8 -mb-8 p-6 rounded-b-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10.5px] font-mono uppercase tracking-wider text-neutral-600 flex items-center gap-1.5">
                <Key className="w-3 h-3 text-amber-600" />
                <span>Authorized Default Credentials</span>
              </span>
              <button
                type="button"
                onClick={handleFillDemo}
                className="text-[10px] uppercase font-mono text-amber-700 hover:text-amber-800 underline cursor-pointer font-medium"
              >
                Auto-fill
              </button>
            </div>
            <div className="bg-white border border-neutral-200 rounded-xs p-2.5 text-[11px] font-mono space-y-1 text-neutral-700 shadow-2xs">
              <div className="flex justify-between">
                <span className="text-neutral-500">Username:</span>
                <span className="text-neutral-900 font-medium">{adminUsername}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500">Passkey:</span>
                <span className="text-amber-700 font-bold">{adminPasswordHash}</span>
              </div>
            </div>
            <p className="text-[10px] text-neutral-500 mt-2 text-center">
              Credentials can be updated anytime in Admin Settings.
            </p>
          </div>
        </div>

        {/* Back to Live Store footer link */}
        <div className="mt-8 text-center text-xs text-neutral-500 font-mono">
          <Link href="/" className="hover:text-neutral-900 transition-colors flex items-center gap-1">
            <span>← Return to Public Showroom</span>
          </Link>
        </div>
      </div>
    );
  }

  // =========================================================================
  // VIEW 2: FULL ADMIN CONTROL CENTER (Light Theme)
  // =========================================================================
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-neutral-900 flex flex-col font-sans select-none">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900 text-white px-4 py-3 rounded-xs shadow-2xl flex items-center gap-2 text-xs animate-in slide-in-from-bottom-2 duration-200 border border-neutral-800">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP COMMAND BAR */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-neutral-200 px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <Link href="/admin" className="font-bold text-sm tracking-tight text-neutral-950 flex items-center gap-1">
              <span>Clubhouse</span>
              <span className="ml-2 text-[10px] font-mono uppercase bg-neutral-100 border border-neutral-200 px-1.5 py-0.5 rounded text-neutral-700 font-semibold">
                Admin
              </span>
            </Link>
          </div>

          <span className="text-neutral-300 hidden sm:inline">|</span>

          {/* Showroom Status Indicator */}
          <div className="hidden md:flex items-center gap-2 text-[11px] font-mono text-neutral-600">
            <span>Showroom</span>
            <span className="text-neutral-300">•</span>
            <span className="text-emerald-700 font-semibold">Catalog Active ({products.length} Styles)</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* View Live Store */}
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-xs text-neutral-700 transition-colors"
          >
            <Store className="w-3.5 h-3.5 text-neutral-500" />
            <span className="hidden sm:inline font-medium">View Public Store</span>
            <ArrowUpRight className="w-3 h-3 text-neutral-400" />
          </Link>

          {/* Log Out / Lock */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xs bg-red-50 hover:bg-red-100 border border-red-200 text-xs text-red-700 transition-colors cursor-pointer font-medium"
            title="Lock administrative panel"
          >
            <LogOut className="w-3.5 h-3.5 text-red-600" />
            <span className="hidden sm:inline">Lock Panel</span>
          </button>
        </div>
      </header>

      {/* MAIN ADMIN WORKSPACE */}
      <div className="flex-grow flex flex-col md:flex-row max-w-[1700px] w-full mx-auto">
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full md:w-64 bg-white border-r border-neutral-200 p-4 shrink-0 shadow-2xs">
          <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 px-3 py-2">
            Operations Menu
          </div>

          <nav className="space-y-1">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: TrendingUp, count: null },
              { id: 'products', label: 'Product Catalog', icon: ShoppingBag, count: products.length },
              { id: 'announcements', label: 'Announcements', icon: Radio, count: announcements.length },
              { id: 'store', label: 'Store & Timings', icon: Store, count: null },
              { id: 'leads', label: 'Customer Leads', icon: Mail, count: metrics.newLeads > 0 ? `${metrics.newLeads} new` : null },
              { id: 'settings', label: 'Settings & Data', icon: Sliders, count: null },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as AdminTab)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xs text-xs font-medium transition-all cursor-pointer ${
                    isActive
                      ? 'bg-neutral-900 text-white font-semibold shadow-xs'
                      : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-neutral-500'}`} />
                    <span>{tab.label}</span>
                  </div>
                  {tab.count && (
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                        isActive
                          ? 'bg-neutral-800 text-white'
                          : String(tab.count).includes('new')
                          ? 'bg-red-50 text-red-700 border border-red-200 font-bold'
                          : 'bg-neutral-100 text-neutral-600 border border-neutral-200'
                      }`}
                    >
                      {tab.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 pt-6 border-t border-neutral-100 px-3 text-[11px] text-neutral-500 font-mono space-y-1">
            <p className="font-semibold text-neutral-700">Admin: {adminUsername.split('@')[0]}</p>
            <p>Clubhouse</p>
            <p className="text-[10px] text-neutral-400">v1.0.0 · Light Luxury Mode</p>
          </div>
        </aside>

        {/* CONTENT AREA */}
        <main className="flex-grow p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {/* =========================================================================
              TAB 1: DASHBOARD OVERVIEW
             ========================================================================= */}
          {activeTab === 'dashboard' && (
            <div className="space-y-8 animate-in fade-in duration-150">
              {/* Top Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight">
                    Store Operations Dashboard
                  </h2>
                  <p className="text-xs text-neutral-500 mt-1">
                    Live operational controls and real-time overview for Clubhouse.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={openAddModal}
                    className="bg-neutral-900 text-white hover:bg-neutral-800 font-semibold text-xs px-4 py-2 rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Style</span>
                  </button>
                  <button
                    onClick={() => setActiveTab('announcements')}
                    className="bg-white text-neutral-800 hover:bg-neutral-50 border border-neutral-200 font-medium text-xs px-3.5 py-2 rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                  >
                    <Radio className="w-3.5 h-3.5 text-amber-600" />
                    <span>Manage Marquee</span>
                  </button>
                </div>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-neutral-200 p-4 rounded-xs shadow-xs">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase">Total Catalog Items</span>
                  <div className="text-2xl sm:text-3xl font-bold text-neutral-950 mt-1">
                    {metrics.total}
                  </div>
                  <div className="text-[10px] text-emerald-700 font-semibold mt-1">
                    {metrics.inStock} Active In Showroom
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-4 rounded-xs shadow-xs">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase">Stock Status</span>
                  <div className="text-2xl sm:text-3xl font-bold text-neutral-950 mt-1">
                    {metrics.inStock} / {metrics.total}
                  </div>
                  <div className="text-[10px] mt-1">
                    {metrics.outOfStock > 0 ? (
                      <span className="text-amber-700 font-semibold">{metrics.outOfStock} items out of stock</span>
                    ) : (
                      <span className="text-emerald-700 font-semibold">100% Items Available</span>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-4 rounded-xs shadow-xs">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase">Customer Inquiries</span>
                  <div className="text-2xl sm:text-3xl font-bold text-neutral-950 mt-1">
                    {leads.length}
                  </div>
                  <div className="text-[10px] mt-1">
                    {metrics.newLeads > 0 ? (
                      <span className="text-red-700 font-semibold">{metrics.newLeads} awaiting reply</span>
                    ) : (
                      <span className="text-emerald-700 font-semibold">All inquiries handled</span>
                    )}
                  </div>
                </div>

                <div className="bg-white border border-neutral-200 p-4 rounded-xs shadow-xs">
                  <span className="text-[11px] font-mono text-neutral-500 uppercase">Active Announcements</span>
                  <div className="text-2xl sm:text-3xl font-bold text-neutral-950 mt-1">
                    {announcements.length}
                  </div>
                  <div className="text-[10px] text-amber-700 font-semibold mt-1">
                    Rotating live in top header marquee
                  </div>
                </div>
              </div>

              {/* Quick Actions & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Inquiries Panel */}
                <div className="lg:col-span-2 bg-white border border-neutral-200 rounded-xs p-5 shadow-xs">
                  <div className="flex items-center justify-between pb-3 border-b border-neutral-100 mb-4">
                    <h3 className="text-sm font-bold text-neutral-950 uppercase tracking-wider font-mono">
                      Recent Inquiries & Newsletter Leads
                    </h3>
                    <button
                      onClick={() => setActiveTab('leads')}
                      className="text-xs text-neutral-600 hover:text-neutral-950 underline cursor-pointer font-medium"
                    >
                      View All Leads
                    </button>
                  </div>

                  {leads.length === 0 ? (
                    <p className="text-xs text-neutral-400 py-6 text-center">No leads recorded yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {leads.slice(0, 4).map((lead) => (
                        <div
                          key={lead.id}
                          className="flex items-center justify-between p-3 rounded-xs bg-neutral-50 border border-neutral-200 text-xs hover:bg-neutral-100/60 transition-colors"
                        >
                          <div className="space-y-0.5">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-neutral-950">{lead.name || lead.contact}</span>
                              <span
                                className={`text-[9.5px] uppercase font-mono px-1.5 py-0.2 rounded font-semibold ${
                                  lead.status === 'new'
                                    ? 'bg-red-50 text-red-700 border border-red-200'
                                    : lead.status === 'contacted'
                                    ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                }`}
                              >
                                {lead.status}
                              </span>
                              <span className="text-[10px] text-neutral-500 font-mono capitalize">
                                [{lead.type}]
                              </span>
                            </div>
                            <p className="text-[11px] text-neutral-600 line-clamp-1">
                              {lead.message || lead.contact}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            {lead.contact.includes('@') ? (
                              <a
                                href={`mailto:${lead.contact}`}
                                className="p-1.5 bg-white border border-neutral-200 hover:bg-neutral-100 rounded text-neutral-700 shadow-2xs"
                                title="Send Email"
                              >
                                <Mail className="w-3.5 h-3.5" />
                              </a>
                            ) : (
                              <a
                                href={`https://wa.me/${lead.contact.replace(/\D/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded text-emerald-700 shadow-2xs"
                                title="Chat on WhatsApp"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Showroom Status Card */}
                <div className="bg-white border border-neutral-200 rounded-xs p-5 flex flex-col justify-between shadow-xs">
                  <div>
                    <h3 className="text-sm font-bold text-neutral-950 uppercase tracking-wider font-mono mb-3">
                      Showroom Operations
                    </h3>
                    <div className="space-y-3 text-xs text-neutral-700">
                      <div>
                        <span className="text-[10.5px] text-neutral-400 font-mono uppercase block">Timings:</span>
                        <span className="font-medium text-neutral-900">{storeInfo.openingHours.formatted}</span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-neutral-400 font-mono uppercase block">Store Phone:</span>
                        <span className="font-medium text-neutral-900">{storeInfo.displayPhone}</span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-neutral-400 font-mono uppercase block">WhatsApp Inquiries:</span>
                        <span className="font-medium text-neutral-900">+{storeInfo.whatsappNumber}</span>
                      </div>
                      <div>
                        <span className="text-[10.5px] text-neutral-400 font-mono uppercase block">Location:</span>
                        <span className="line-clamp-2 text-neutral-800">Clubhouse store</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('store')}
                    className="mt-6 w-full py-2 bg-neutral-100 hover:bg-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-900 rounded-xs transition-colors cursor-pointer border border-neutral-200"
                  >
                    Edit Showroom Details
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 2: PRODUCT CATALOG MANAGEMENT
             ========================================================================= */}
          {activeTab === 'products' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              {/* Header & Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
                <div>
                  <h2 className="text-xl font-bold text-neutral-950 tracking-tight flex items-center gap-2">
                    <span>Product Catalog Management</span>
                    <span className="text-xs font-mono text-neutral-600 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded">
                      {filteredProducts.length} of {products.length} Styles
                    </span>
                  </h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Modify prices, edit descriptions, toggle in-stock status, or add new garment styles.
                  </p>
                </div>

                <button
                  onClick={openAddModal}
                  className="bg-neutral-900 text-white hover:bg-neutral-800 font-semibold text-xs px-4 py-2.5 rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New Product</span>
                </button>
              </div>

              {/* Filters Bar */}
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 bg-white p-3 rounded-xs border border-neutral-200 shadow-2xs">
                {/* Search */}
                <div className="relative flex-grow max-w-md">
                  <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-2.5 pointer-events-none" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by title, Hindi, fabric, or ID..."
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xs pl-9 pr-3.5 py-1.5 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 focus:bg-white transition-colors"
                  />
                  {productSearch && (
                    <button
                      onClick={() => setProductSearch('')}
                      className="absolute right-2.5 top-2 text-neutral-400 hover:text-neutral-700"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 overflow-x-auto">
                  {/* Category Filter */}
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-neutral-50 border border-neutral-200 text-xs text-neutral-800 rounded-xs px-2.5 py-1.5 focus:outline-none focus:border-neutral-900"
                  >
                    <option value="all">All Departments</option>
                    <option value="ethnic">Ethnic & Festive</option>
                    <option value="women">Women</option>
                    <option value="men">Menswear</option>
                    <option value="kids">Kids Collection</option>
                    <option value="western">Western & Co-ords</option>
                  </select>

                  {/* Stock Filter */}
                  <select
                    value={stockFilter}
                    onChange={(e) => setStockFilter(e.target.value as any)}
                    className="bg-neutral-50 border border-neutral-200 text-xs text-neutral-800 rounded-xs px-2.5 py-1.5 focus:outline-none focus:border-neutral-900"
                  >
                    <option value="all">All Stock Status</option>
                    <option value="in-stock">In Stock Only</option>
                    <option value="out-of-stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              {/* Products Table */}
              <div className="bg-white border border-neutral-200 rounded-xs overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10.5px]">
                      <tr>
                        <th className="py-3 px-4">Garment</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Price</th>
                        <th className="py-3 px-4">Stock Status</th>
                        <th className="py-3 px-4">Featured</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {filteredProducts.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-neutral-400">
                            No garments found matching the filters.
                          </td>
                        </tr>
                      ) : (
                        filteredProducts.map((p) => {
                          const isOutOfStock = p.inStockNotice === 'Out of Stock' || p.inStockNotice === '';
                          return (
                            <tr key={p.id} className="hover:bg-neutral-50/80 transition-colors">
                              {/* Garment Title & Image */}
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-3">
                                  <div className="relative w-10 h-13 bg-neutral-100 rounded-xs overflow-hidden shrink-0 border border-neutral-200">
                                    <Image
                                      src={p.images[0] || '/photo/photo-01-winter-story.jpeg'}
                                      alt={p.name}
                                      fill
                                      className="object-cover"
                                    />
                                  </div>
                                  <div className="max-w-xs">
                                    <div className="font-semibold text-neutral-950 truncate">{p.name}</div>
                                    {p.hindiName && (
                                      <div className="text-[11px] text-neutral-500 font-devanagari truncate">
                                        {p.hindiName}
                                      </div>
                                    )}
                                    <div className="text-[10px] font-mono text-neutral-400 mt-0.5">
                                      ID: {p.id}
                                    </div>
                                  </div>
                                </div>
                              </td>

                              {/* Category */}
                              <td className="py-3 px-4">
                                <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-neutral-100 border border-neutral-200 text-neutral-700 font-medium">
                                  {p.categoryLabel || p.category}
                                </span>
                              </td>

                              {/* Price */}
                              <td className="py-3 px-4 font-mono">
                                <div className="font-bold text-neutral-900">₹{p.price?.toLocaleString('en-IN')}</div>
                                {p.originalPrice && p.originalPrice > (p.price || 0) && (
                                  <div className="text-[10.5px] text-neutral-400 line-through">
                                    ₹{p.originalPrice.toLocaleString('en-IN')}
                                  </div>
                                )}
                              </td>

                              {/* Stock Switch */}
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => toggleStock(p.id)}
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10.5px] font-medium transition-colors cursor-pointer ${
                                    !isOutOfStock
                                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                                      : 'bg-neutral-100 text-neutral-500 border border-neutral-200 hover:bg-neutral-200'
                                  }`}
                                  title="Click to toggle stock status"
                                >
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full ${
                                      !isOutOfStock ? 'bg-emerald-500' : 'bg-neutral-400'
                                    }`}
                                  />
                                  <span>{!isOutOfStock ? 'In Stock' : 'Out of Stock'}</span>
                                </button>
                              </td>

                              {/* Featured Toggle */}
                              <td className="py-3 px-4">
                                <button
                                  onClick={() => toggleFeatured(p.id)}
                                  className={`p-1.5 rounded cursor-pointer transition-colors ${
                                    p.featured
                                      ? 'text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                                      : 'text-neutral-400 hover:text-neutral-600'
                                  }`}
                                  title={p.featured ? 'Featured Product' : 'Mark as Featured'}
                                >
                                  <Sparkles className="w-4 h-4 fill-current" />
                                </button>
                              </td>

                              {/* Actions */}
                              <td className="py-3 px-4 text-right space-x-2">
                                <button
                                  onClick={() => openEditModal(p)}
                                  className="p-1.5 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-700 rounded cursor-pointer transition-colors shadow-2xs"
                                  title="Edit Garment"
                                >
                                  <Edit className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => setDeletingProductId(p.id)}
                                  className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded cursor-pointer transition-colors shadow-2xs"
                                  title="Delete Garment"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 3: ANNOUNCEMENT MARQUEE EDITOR
             ========================================================================= */}
          {activeTab === 'announcements' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="pb-4 border-b border-neutral-200">
                <h2 className="text-xl font-bold text-neutral-950 tracking-tight">
                  Announcement Bar & Marquee Alerts
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Manage the top scrolling banner that appears at the very top of every customer page.
                </p>
              </div>

              {/* Live Preview Box */}
              <div className="bg-white border border-neutral-200 rounded-xs p-4 shadow-xs">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-neutral-500 block mb-2 font-semibold">
                  Live Marquee Preview:
                </span>
                <div className="bg-[#F6F4F0] text-neutral-800 py-2 px-4 rounded-xs overflow-hidden whitespace-nowrap text-xs font-medium border border-neutral-300">
                  <div className="flex items-center gap-6 animate-marquee">
                    {[...announcements, ...announcements, ...announcements].map((item, i) => (
                      <div key={i} className="inline-flex items-center gap-6 shrink-0">
                        <span>{item}</span>
                        <span className="text-neutral-400">•</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Add New Announcement Form */}
              <div className="bg-white border border-neutral-200 rounded-xs p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-950 mb-3 font-mono">
                  Add Announcement
                </h3>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={newAnnouncementText}
                    onChange={(e) => setNewAnnouncementText(e.target.value)}
                    placeholder="e.g., Special Festive Sale: 20% Off on All Silk Kurtas this Sunday!"
                    className="flex-grow bg-neutral-50 border border-neutral-300 rounded-xs px-3.5 py-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-neutral-900 focus:bg-white"
                  />
                  <button
                    onClick={() => {
                      if (newAnnouncementText.trim()) {
                        addAnnouncement(newAnnouncementText.trim());
                        setNewAnnouncementText('');
                        triggerToast('New announcement published!');
                      }
                    }}
                    className="bg-neutral-900 text-white hover:bg-neutral-800 px-4 py-2.5 rounded-xs text-xs font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Announcements List */}
              <div className="bg-white border border-neutral-200 rounded-xs p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-4 font-mono">
                  Active Messages ({announcements.length})
                </h3>
                <div className="space-y-2.5">
                  {announcements.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 bg-neutral-50 border border-neutral-200 rounded-xs text-xs hover:bg-neutral-100/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-neutral-400 font-mono text-[11px] font-bold">{idx + 1}.</span>
                        <span className="text-neutral-900 font-medium">{item}</span>
                      </div>
                      <button
                        onClick={() => {
                          deleteAnnouncement(idx);
                          triggerToast('Announcement removed.');
                        }}
                        className="p-1 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                        title="Delete Announcement"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 4: STORE OPERATIONS & TIMINGS
             ========================================================================= */}
          {activeTab === 'store' && (
            <div className="space-y-6 animate-in fade-in duration-150 max-w-3xl">
              <div className="pb-4 border-b border-neutral-200">
                <h2 className="text-xl font-bold text-neutral-950 tracking-tight">
                  Store Information & Showroom Operations
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Update customer-facing contact details, WhatsApp routing, and opening hours.
                </p>
              </div>

              <form onSubmit={handleSaveStoreOps} className="bg-white border border-neutral-200 rounded-xs p-6 space-y-5 shadow-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                      Store Display Phone
                    </label>
                    <input
                      type="text"
                      value={storeForm.displayPhone}
                      onChange={(e) => setStoreForm({ ...storeForm, displayPhone: e.target.value })}
                      placeholder="+91 94150 42724"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                      Dialable Phone (no spaces)
                    </label>
                    <input
                      type="text"
                      value={storeForm.phone}
                      onChange={(e) => setStoreForm({ ...storeForm, phone: e.target.value })}
                      placeholder="+919415042724"
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                    WhatsApp Inquiry Number (with country code)
                  </label>
                  <input
                    type="text"
                    value={storeForm.whatsappNumber}
                    onChange={(e) => setStoreForm({ ...storeForm, whatsappNumber: e.target.value })}
                    placeholder="919415042724"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                  />
                  <p className="text-[10.5px] text-neutral-500 mt-1">
                    Used for all direct WhatsApp click-to-chat inquiry links across the site.
                  </p>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                    Opening Hours Notice
                  </label>
                  <input
                    type="text"
                    value={storeForm.openingHours}
                    onChange={(e) => setStoreForm({ ...storeForm, openingHours: e.target.value })}
                    placeholder="10:30 AM - 9:30 PM (All 7 Days)"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                  />
                </div>

                <div className="pt-3 border-t border-neutral-100 flex justify-end">
                  <button
                    type="submit"
                    className="bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xs transition-colors cursor-pointer shadow-xs"
                  >
                    Save Showroom Settings
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* =========================================================================
              TAB 5: CUSTOMER LEADS CRM
             ========================================================================= */}
          {activeTab === 'leads' && (
            <div className="space-y-6 animate-in fade-in duration-150">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200">
                <div>
                  <h2 className="text-xl font-bold text-neutral-950 tracking-tight flex items-center gap-2">
                    <span>Customer Inquiries & Leads CRM</span>
                    <span className="text-xs font-mono text-neutral-600 bg-neutral-100 border border-neutral-200 px-2 py-0.5 rounded">
                      {leads.length} Records
                    </span>
                  </h2>
                  <p className="text-xs text-neutral-500 mt-0.5">
                    Track newsletter subscribers, WhatsApp size inquiries, and store trial bookings.
                  </p>
                </div>

                <button
                  onClick={() => setIsAddLeadModalOpen(true)}
                  className="bg-neutral-900 text-white hover:bg-neutral-800 font-semibold text-xs px-4 py-2.5 rounded-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Record In-Store Lead</span>
                </button>
              </div>

              {/* Leads Table */}
              <div className="bg-white border border-neutral-200 rounded-xs overflow-hidden shadow-xs">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 border-b border-neutral-200 text-neutral-500 font-mono uppercase text-[10.5px]">
                      <tr>
                        <th className="py-3 px-4">Contact / Name</th>
                        <th className="py-3 px-4">Inquiry Type</th>
                        <th className="py-3 px-4">Inquiry Message / Product</th>
                        <th className="py-3 px-4">Date</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {leads.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-neutral-400">
                            No customer inquiries recorded yet.
                          </td>
                        </tr>
                      ) : (
                        leads.map((lead) => (
                          <tr key={lead.id} className="hover:bg-neutral-50/80 transition-colors">
                            <td className="py-3 px-4">
                              <div className="font-semibold text-neutral-950">{lead.name || 'Anonymous Visitor'}</div>
                              <div className="text-[11px] text-neutral-500 font-mono">{lead.contact}</div>
                            </td>
                            <td className="py-3 px-4">
                              <span className="inline-block px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-neutral-100 border border-neutral-200 text-neutral-700 font-medium">
                                {lead.type}
                              </span>
                            </td>
                            <td className="py-3 px-4 max-w-sm">
                              <div className="text-neutral-700 line-clamp-2">{lead.message || '—'}</div>
                              {lead.productName && (
                                <div className="text-[10px] text-amber-700 mt-0.5 font-mono font-medium">
                                  Ref: {lead.productName}
                                </div>
                              )}
                            </td>
                            <td className="py-3 px-4 text-[11px] font-mono text-neutral-400 whitespace-nowrap">
                              {lead.createdAt}
                            </td>
                            <td className="py-3 px-4">
                              <select
                                value={lead.status}
                                onChange={(e) => updateLeadStatus(lead.id, e.target.value as any)}
                                className={`text-[10px] uppercase font-mono px-2 py-1 rounded border bg-white focus:outline-none font-semibold ${
                                  lead.status === 'new'
                                    ? 'border-red-300 text-red-700 bg-red-50'
                                    : lead.status === 'contacted'
                                    ? 'border-amber-300 text-amber-700 bg-amber-50'
                                    : 'border-emerald-300 text-emerald-700 bg-emerald-50'
                                }`}
                              >
                                <option value="new">New</option>
                                <option value="contacted">Contacted</option>
                                <option value="completed">Completed</option>
                              </select>
                            </td>
                            <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                              {lead.contact.includes('@') ? (
                                <a
                                  href={`mailto:${lead.contact}`}
                                  className="inline-block p-1.5 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 text-neutral-700 rounded shadow-2xs"
                                  title="Send Email"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                </a>
                              ) : (
                                <a
                                  href={`https://wa.me/${lead.contact.replace(/\D/g, '')}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-block p-1.5 bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 rounded shadow-2xs"
                                  title="Open WhatsApp"
                                >
                                  <MessageCircle className="w-3.5 h-3.5" />
                                </a>
                              )}
                              <button
                                onClick={() => {
                                  deleteLead(lead.id);
                                  triggerToast('Lead deleted.');
                                }}
                                className="p-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded cursor-pointer shadow-2xs"
                                title="Delete Lead"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              TAB 6: SETTINGS & DATA TOOLS
             ========================================================================= */}
          {activeTab === 'settings' && (
            <div className="space-y-8 animate-in fade-in duration-150 max-w-3xl">
              <div className="pb-4 border-b border-neutral-200">
                <h2 className="text-xl font-bold text-neutral-950 tracking-tight">
                  Admin Credentials & Security Settings
                </h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Manage administrator access credentials, export data backups, or restore factory settings.
                </p>
              </div>

              {/* Password Change Form */}
              <div className="bg-white border border-neutral-200 rounded-xs p-6 space-y-4 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-950 font-mono flex items-center gap-2">
                  <Key className="w-4 h-4 text-amber-600" />
                  <span>Update Security Passkey</span>
                </h3>

                {pwdFeedback && (
                  <div
                    className={`p-3 rounded-xs text-xs font-medium ${
                      pwdFeedback.includes('successfully')
                        ? 'bg-emerald-50 border border-emerald-200 text-emerald-800'
                        : 'bg-red-50 border border-red-200 text-red-800'
                    }`}
                  >
                    {pwdFeedback}
                  </div>
                )}

                <form onSubmit={handleUpdatePassword} className="space-y-3">
                  <div>
                    <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                      Admin Username / Email
                    </label>
                    <input
                      type="text"
                      value={newAdminUser}
                      onChange={(e) => setNewAdminUser(e.target.value)}
                      placeholder={adminUsername}
                      className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                        New Passkey
                      </label>
                      <input
                        type="password"
                        value={newAdminPwd}
                        onChange={(e) => setNewAdminPwd(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono uppercase text-neutral-600 mb-1 font-semibold">
                        Confirm New Passkey
                      </label>
                      <input
                        type="password"
                        value={confirmAdminPwd}
                        onChange={(e) => setConfirmAdminPwd(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-xs text-neutral-900 focus:bg-white"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xs transition-colors cursor-pointer shadow-xs"
                  >
                    Save New Credentials
                  </button>
                </form>
              </div>

              {/* Data Backup & Restore */}
              <div className="bg-white border border-neutral-200 rounded-xs p-6 space-y-4 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-950 font-mono flex items-center gap-2">
                  <Download className="w-4 h-4 text-emerald-600" />
                  <span>Backup & Restore Catalog Data</span>
                </h3>
                <p className="text-xs text-neutral-600">
                  Export all product modifications, custom prices, announcements, and leads as a JSON snapshot, or restore from a previous file.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={handleExport}
                    className="bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-medium px-4 py-2.5 rounded-xs flex items-center gap-2 transition-colors cursor-pointer border border-neutral-200 shadow-2xs"
                  >
                    <Download className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Download JSON Backup</span>
                  </button>

                  <label className="bg-neutral-100 hover:bg-neutral-200 text-neutral-900 text-xs font-medium px-4 py-2.5 rounded-xs flex items-center gap-2 transition-colors cursor-pointer border border-neutral-200 shadow-2xs">
                    <Upload className="w-3.5 h-3.5 text-neutral-700" />
                    <span>Import / Restore Backup</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Factory Reset */}
              <div className="bg-red-50/60 border border-red-200 rounded-xs p-6 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-red-700 font-mono flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-600" />
                  <span>Factory Reset Data</span>
                </h3>
                <p className="text-xs text-red-700/80 leading-relaxed">
                  Reset the store back to initial static defaults. This will erase custom products, price overrides, and locally recorded leads.
                </p>

                {isResetConfirmOpen ? (
                  <div className="flex items-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        resetToDefaults();
                        setIsResetConfirmOpen(false);
                        triggerToast('Store restored to factory default state.');
                      }}
                      className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase px-4 py-2 rounded-xs cursor-pointer shadow-xs"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      onClick={() => setIsResetConfirmOpen(false)}
                      className="text-xs text-neutral-600 hover:text-neutral-900 underline cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsResetConfirmOpen(true)}
                    className="bg-red-100 hover:bg-red-200 border border-red-300 text-red-800 text-xs font-semibold uppercase tracking-wider px-4 py-2 rounded-xs transition-colors cursor-pointer"
                  >
                    Reset to Factory Defaults
                  </button>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* =========================================================================
          MODAL: ADD / EDIT PRODUCT (Light Theme)
         ========================================================================= */}
      {(isAddModalOpen || editingProduct) && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => {
            setIsAddModalOpen(false);
            setEditingProduct(null);
          }}
        >
          <div
            className="w-full max-w-2xl bg-white border border-neutral-200 rounded-sm shadow-2xl p-6 my-8 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-neutral-200 mb-5">
              <h3 className="text-sm font-bold uppercase tracking-wider text-neutral-950 font-mono">
                {editingProduct ? 'Edit Garment Details' : 'Add New Garment to Catalog'}
              </h3>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setEditingProduct(null);
                }}
                className="text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Garment Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={productForm.name || ''}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    placeholder="e.g. Pure Chanderi Kurta Set"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Hindi Name (Optional)
                  </label>
                  <input
                    type="text"
                    value={productForm.hindiName || ''}
                    onChange={(e) => setProductForm({ ...productForm, hindiName: e.target.value })}
                    placeholder="e.g. चंदेरी सिल्क कुर्ता"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 font-devanagari focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Category
                  </label>
                  <select
                    value={productForm.category || 'ethnic'}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      const labels: Record<string, string> = {
                        ethnic: 'Ethnic & Festive',
                        women: "Women's Collection",
                        men: 'Menswear & Casuals',
                        kids: 'Kids Collection',
                        western: 'Western & Co-ords',
                        seasonal: 'Seasonal Winterwear',
                      };
                      setProductForm({
                        ...productForm,
                        category: val,
                        categoryLabel: labels[val] || val,
                      });
                    }}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-2.5 py-2 text-neutral-900 focus:bg-white"
                  >
                    <option value="ethnic">Ethnic & Festive</option>
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="kids">Kids</option>
                    <option value="western">Western</option>
                    <option value="seasonal">Seasonal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Gender
                  </label>
                  <select
                    value={productForm.gender || 'women'}
                    onChange={(e) => setProductForm({ ...productForm, gender: e.target.value as any })}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-2.5 py-2 text-neutral-900 focus:bg-white"
                  >
                    <option value="women">Women</option>
                    <option value="men">Men</option>
                    <option value="kids">Kids</option>
                    <option value="unisex">Unisex</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    value={productForm.price || 0}
                    onChange={(e) => setProductForm({ ...productForm, price: Number(e.target.value) })}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 font-mono focus:bg-white font-bold"
                  />
                </div>

                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Original MRP (₹)
                  </label>
                  <input
                    type="number"
                    value={productForm.originalPrice || 0}
                    onChange={(e) => setProductForm({ ...productForm, originalPrice: Number(e.target.value) })}
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 font-mono focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Fabric & Composition
                  </label>
                  <input
                    type="text"
                    value={productForm.fabric || ''}
                    onChange={(e) => setProductForm({ ...productForm, fabric: e.target.value })}
                    placeholder="e.g. 100% Pure Chanderi Silk & Mulmul Lining"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                    Collection Name
                  </label>
                  <input
                    type="text"
                    value={productForm.collection || ''}
                    onChange={(e) => setProductForm({ ...productForm, collection: e.target.value })}
                    placeholder="e.g. The Festive Edit"
                    className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={productForm.description || ''}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  placeholder="Detailed description of the cut, embroidery, and occasion suitability..."
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                />
              </div>

              {/* Photo selector from showroom gallery */}
              <div>
                <label className="block text-neutral-600 mb-1.5 font-mono uppercase text-[10.5px] font-semibold">
                  Select Gallery Image (or enter custom path)
                </label>
                <input
                  type="text"
                  value={productForm.images?.[0] || ''}
                  onChange={(e) => setProductForm({ ...productForm, images: [e.target.value, productForm.images?.[1] || ''] })}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 font-mono text-[11px] mb-2 focus:bg-white"
                  placeholder="/photo/photo-01-winter-story.jpeg"
                />

                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {LOCAL_PHOTOS.map((photo, i) => (
                    <button
                      type="button"
                      key={i}
                      onClick={() =>
                        setProductForm({
                          ...productForm,
                          images: [photo, productForm.images?.[1] || photo],
                        })
                      }
                      className={`relative w-12 h-16 rounded-xs overflow-hidden shrink-0 border transition-all cursor-pointer ${
                        productForm.images?.[0] === photo
                          ? 'border-neutral-900 ring-2 ring-neutral-900/30'
                          : 'border-neutral-200 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image src={photo} alt="Photo option" fill className="object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Checkboxes */}
              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={!!productForm.featured}
                    onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                    className="w-4 h-4 rounded border-neutral-300 text-neutral-900 cursor-pointer"
                  />
                  <span className="text-neutral-800 font-medium">Featured on Homepage</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={productForm.inStockNotice !== 'Out of Stock'}
                    onChange={(e) =>
                      setProductForm({
                        ...productForm,
                        inStockNotice: e.target.checked
                          ? 'Available in store.'
                          : 'Out of Stock',
                      })
                    }
                    className="w-4 h-4 rounded border-neutral-300 text-neutral-900 cursor-pointer"
                  />
                  <span className="text-neutral-800 font-medium">Currently In Stock</span>
                </label>
              </div>

              <div className="pt-4 border-t border-neutral-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddModalOpen(false);
                    setEditingProduct(null);
                  }}
                  className="px-4 py-2 border border-neutral-200 text-neutral-600 hover:bg-neutral-50 rounded-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-neutral-900 text-white font-semibold uppercase tracking-wider rounded-xs hover:bg-neutral-800 cursor-pointer shadow-xs"
                >
                  {editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: CONFIRM PRODUCT DELETE (Light Theme)
         ========================================================================= */}
      {deletingProductId && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setDeletingProductId(null)}
        >
          <div
            className="w-full max-w-sm bg-white border border-neutral-200 rounded-sm p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-red-600">
              <AlertTriangle className="w-5 h-5" />
              <h3 className="font-bold text-sm text-neutral-950">Delete Garment from Catalog?</h3>
            </div>
            <p className="text-xs text-neutral-600 leading-relaxed">
              Are you sure you want to remove this garment from the store catalog? This action will immediately unlist it from the live collection.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingProductId(null)}
                className="px-3.5 py-1.5 border border-neutral-200 text-xs text-neutral-600 hover:bg-neutral-50 rounded-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteProduct}
                className="px-4 py-1.5 bg-red-600 hover:bg-red-700 text-xs font-semibold text-white rounded-xs shadow-xs"
              >
                Delete Product
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: RECORD MANUAL IN-STORE LEAD (Light Theme)
         ========================================================================= */}
      {isAddLeadModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setIsAddLeadModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white border border-neutral-200 rounded-sm p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
              <h3 className="font-bold text-sm text-neutral-950 font-mono uppercase">
                Record Customer Inquiry / Fitting Note
              </h3>
              <button onClick={() => setIsAddLeadModalOpen(false)} className="text-neutral-400 hover:text-neutral-700">
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateLead} className="space-y-3 text-xs">
              <div>
                <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={leadFormData.name}
                  onChange={(e) => setLeadFormData({ ...leadFormData, name: e.target.value })}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                  Phone or Email *
                </label>
                <input
                  type="text"
                  required
                  value={leadFormData.contact}
                  onChange={(e) => setLeadFormData({ ...leadFormData, contact: e.target.value })}
                  placeholder="+91 98390 00000 or customer@gmail.com"
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                  Inquiry Type
                </label>
                <select
                  value={leadFormData.type}
                  onChange={(e) => setLeadFormData({ ...leadFormData, type: e.target.value as any })}
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-2.5 py-2 text-neutral-900 focus:bg-white"
                >
                  <option value="inquiry">General Garment Inquiry</option>
                  <option value="trial">Showroom Fitting Trial</option>
                  <option value="custom">Custom Stitching / Size Request</option>
                  <option value="newsletter">Newsletter Subscriber</option>
                </select>
              </div>

              <div>
                <label className="block text-neutral-600 mb-1 font-mono uppercase text-[10.5px] font-semibold">
                  Notes / Requested Garment
                </label>
                <textarea
                  rows={3}
                  value={leadFormData.message}
                  onChange={(e) => setLeadFormData({ ...leadFormData, message: e.target.value })}
                  placeholder="Customer requested Size XL in Silk Kurta for wedding next week..."
                  className="w-full bg-neutral-50 border border-neutral-300 rounded-xs px-3 py-2 text-neutral-900 focus:bg-white"
                />
              </div>

              <div className="pt-3 border-t border-neutral-200 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddLeadModalOpen(false)}
                  className="px-3.5 py-1.5 border border-neutral-200 text-neutral-600 hover:bg-neutral-50 rounded-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-neutral-900 text-white font-semibold uppercase rounded-xs hover:bg-neutral-800 cursor-pointer shadow-xs"
                >
                  Save Lead
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
