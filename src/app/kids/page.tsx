import type { Metadata } from 'next';
import { StoreDepartment } from '@/components/sections/StoreDepartment';

export const metadata: Metadata = {
  title: 'Kidswear | Clubhouse',
  description:
    'Shop festive kurta sets and lehenga cholis for kids at Clubhouse.',
  alternates: { canonical: 'https://clubhouse.com/kids' },
};

export default function KidswearPage() {
  return <StoreDepartment title="Kidswear" gender="kids" />;
}
