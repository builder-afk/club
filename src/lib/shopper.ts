'use client';

import { useMemo, useSyncExternalStore } from 'react';

/** Bag and wishlist, kept in the shopper's browser and shared by every page. */
const BAG_KEYS = ['clubhouse_bag'];
const WISHLIST_KEYS = ['copdrop_wishlist', 'clubhouse_wishlist'];
const CHANGE_EVENT = 'clubhouse:shopper-change';

function read(keys: string[], fallback: string): string {
  try {
    for (const key of keys) {
      const value = localStorage.getItem(key);
      if (value) return value;
    }
  } catch {}
  return fallback;
}

function write(keys: string[], value: string) {
  try {
    keys.forEach((key) => localStorage.setItem(key, value));
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

export interface BagItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

type BagOption = Omit<BagItem, 'quantity'>;

export const MAX_QUANTITY = 10;

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity) || 1));
}

function parseBag(raw: string): BagItem[] {
  try {
    const items = JSON.parse(raw);
    if (!Array.isArray(items)) return [];
    return items
      .filter((item) => item && typeof item.productId === 'string')
      .map((item) => ({
        productId: item.productId,
        size: String(item.size ?? ''),
        color: String(item.color ?? ''),
        quantity: clampQuantity(item.quantity),
      }));
  } catch {
    return [];
  }
}

const isSameOption = (a: BagOption, b: BagOption) =>
  a.productId === b.productId && a.size === b.size && a.color === b.color;

const readBag = () => parseBag(read(BAG_KEYS, '[]'));
const writeBag = (items: BagItem[]) => write(BAG_KEYS, JSON.stringify(items));

function parseIds(raw: string): string[] {
  try {
    const ids = JSON.parse(raw);
    return Array.isArray(ids) ? ids : [];
  } catch {
    return [];
  }
}

export function useBag(): BagItem[] {
  const raw = useSyncExternalStore(subscribe, () => read(BAG_KEYS, '[]'), () => '[]');
  return useMemo(() => parseBag(raw), [raw]);
}

export function useBagCount(): number {
  return useBag().reduce((sum, item) => sum + item.quantity, 0);
}

/** Adds one piece, or raises the quantity when the same size and color is already in the bag. */
export function addToBag(option: BagOption) {
  const items = readBag();
  const existing = items.find((item) => isSameOption(item, option));
  writeBag(
    existing
      ? items.map((item) =>
          item === existing ? { ...item, quantity: clampQuantity(item.quantity + 1) } : item
        )
      : [...items, { ...option, quantity: 1 }]
  );
}

export function setBagQuantity(option: BagOption, quantity: number) {
  writeBag(
    readBag().map((item) =>
      isSameOption(item, option) ? { ...item, quantity: clampQuantity(quantity) } : item
    )
  );
}

export function removeFromBag(option: BagOption) {
  writeBag(readBag().filter((item) => !isSameOption(item, option)));
}

export function useWishlist(): string[] {
  const raw = useSyncExternalStore(subscribe, () => read(WISHLIST_KEYS, '[]'), () => '[]');
  return useMemo(() => parseIds(raw), [raw]);
}

/** Returns true when the product is now on the wishlist. */
export function toggleWishlist(id: string): boolean {
  const ids = parseIds(read(WISHLIST_KEYS, '[]'));
  const exists = ids.includes(id);
  write(WISHLIST_KEYS, JSON.stringify(exists ? ids.filter((i) => i !== id) : [...ids, id]));
  return !exists;
}
