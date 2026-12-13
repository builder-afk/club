import type { Metadata } from 'next';
import { StoreDepartment } from '@/components/sections/StoreDepartment';

export const metadata: Metadata = {
  title: 'Womenswear | Clubhouse',
  description:
    "Shop women's sarees, kurta sets, anarkalis, dresses and co-ords at Clubhouse.",
  alternates: { canonical: 'https://clubhouse.com/womens' },
};

export default function WomenswearPage() {
  return <StoreDepartment title="Womenswear" gender="women" />;
}
