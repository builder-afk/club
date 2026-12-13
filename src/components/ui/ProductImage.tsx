import Image from 'next/image';

interface ProductImageProps {
  src: string;
  alt: string;
  sizes: string;
  /** Set for images visible on first paint so they are not lazy-loaded. */
  eager?: boolean;
  className?: string;
}

/**
 * Fills its nearest positioned parent with a resized AVIF/WebP image.
 * Admins can save products with arbitrary image URLs, which next/image rejects
 * unless the host is configured, so those fall back to a plain <img>.
 */
export function ProductImage({ src, alt, sizes, eager = false, className = '' }: ProductImageProps) {
  const loading = eager ? 'eager' : 'lazy';
  const canOptimize =
    (src.startsWith('/') && !src.startsWith('//')) ||
    src.startsWith('https://images.unsplash.com/');

  if (!canOptimize) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        loading={loading}
        className={`absolute inset-0 w-full h-full object-contain ${className}`}
      />
    );
  }

  return (
    <Image src={src} alt={alt} fill sizes={sizes} loading={loading} className={`object-contain ${className}`} />
  );
}
