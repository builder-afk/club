import type { Metadata } from 'next';
import { BagContent } from '@/components/sections/BagContent';

export const metadata: Metadata = {
  title: 'Your Bag | Clubhouse',
  robots: { index: false },
};

export default function BagPage() {
  return <BagContent />;
}
