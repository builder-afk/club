'use client';

import React, { useEffect, useRef } from 'react';
import { Inter } from 'next/font/google';
import Link from 'next/link';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { BASE_PLATE, PACKSHOT_SHEET, TRY_ON_PRODUCTS, tryOnImage } from '@/data/tryOn';
import { createStage } from './stage';
import { MoreProducts } from './MoreProducts';
import styles from './TryOn.module.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

const PHONE = '(max-width: 819.98px)';
const TILE_COUNT = 60; // 10 × 6; phones show the first 45 (5 × 9)
const SIZES = ['S', 'M', 'L', 'XL'];
const DEFAULT_SIZE = 'M';

function Plate({ file, className }: { file: string; className: string }) {
  return (
    <picture>
      <source media={PHONE} srcSet={tryOnImage(file, 1280)} />
      {/* The plates are already resized and converted by the image proxy. */}
      <img src={tryOnImage(file, 2048)} alt="" draggable={false} data-plate className={className} />
    </picture>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" className={styles.arrow} aria-hidden>
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function TryOn() {
  const navRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  // The stage animates these elements directly, so this component never re-renders.
  useEffect(() => {
    if (!heroRef.current || !navRef.current) return;
    return createStage(heroRef.current, navRef.current);
  }, []);

  const first = TRY_ON_PRODUCTS[0];
  const sheets = {
    '--sheet-desktop': `url("${tryOnImage(PACKSHOT_SHEET, 2048)}")`,
    '--sheet-phone': `url("${tryOnImage(PACKSHOT_SHEET, 1024)}")`,
  } as React.CSSProperties;

  return (
    <>
      <div ref={navRef}>
        <Navbar />
      </div>
      <main>
      <section ref={heroRef} aria-label="Virtual try-on" className={`${styles.hero} ${inter.className}`} style={sheets}>
        <div data-part="plates" className={styles.plates}>
          <Plate file={BASE_PLATE} className={styles.plate} />
          {TRY_ON_PRODUCTS.map((product, i) => (
            <Plate
              key={product.plate}
              file={product.plate}
              className={`${styles.plate} ${styles.wear} ${i === 0 ? styles.on : ''}`}
            />
          ))}
        </div>

        <div data-part="rail" className={styles.rail} />

        <div data-part="copy" className={styles.copy}>
          <p className={styles.eyebrow}>New Season</p>
          <h1 data-part="title" className={`${styles.mask} ${styles.title}`}>
            <span>{first.title}</span>
          </h1>
          <div data-part="price" className={`${styles.mask} ${styles.price}`}>
            <span>{first.price}</span>
          </div>
          <Link href="/mens" data-part="shop" data-hold draggable={false} className={styles.shop}>
            Shop Now
            <Arrow />
          </Link>
        </div>

        <div data-part="dashes" className={styles.dashes} aria-hidden>
          {TRY_ON_PRODUCTS.map((product, i) => (
            <span key={product.plate} className={i === 0 ? styles.dashOn : undefined} />
          ))}
        </div>

        <div className={styles.scroller} aria-hidden />

        <div data-hold className={styles.pill}>
          <div data-part="thumb" className={styles.thumb} />
          <div className={styles.meta}>
            <div data-part="pillName" className={styles.pillName}>{first.cartName}</div>
            <div data-part="pillColor" className={styles.pillColor}>{first.color}</div>
          </div>
          <select data-part="size" aria-label="Size" defaultValue={DEFAULT_SIZE} className={styles.size}>
            {SIZES.map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <div data-part="pillPrice" className={styles.pillPrice}>{first.price}</div>
          <button type="button" data-part="add" className={styles.add}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden>
              <path d="M3.5 5.5h9l-.7 8h-7.6zM6 7V4.6a2 2 0 0 1 4 0V7" />
            </svg>
            <span data-part="addLabel">Add to cart</span>
          </button>
        </div>

        <div className={styles.drag} aria-hidden>
          Drag to explore
          <Arrow />
        </div>

        <div data-part="tiles" className={styles.tiles} aria-hidden>
          {Array.from({ length: TILE_COUNT }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </section>
      <MoreProducts />
      </main>
      <Footer />
    </>
  );
}
