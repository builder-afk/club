import type { Metadata } from 'next';
import { ProductLookPage } from '@/components/sections/ProductLookPage';

export const metadata: Metadata = {
  title: 'Try the Look | Clubhouse',
};

export default function RunwayPage() {
  return <ProductLookPage />;
}
