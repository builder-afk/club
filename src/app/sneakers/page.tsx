import { Metadata } from 'next';
import { SneakersPageContent } from '@/components/sections/SneakersPageContent';

export const metadata: Metadata = {
  title: 'Sneakers & Footwear | Clubhouse',
  description:
    'Explore curated sneakers, low tops, high tops, official collaborations, and streetwear footwear at Clubhouse.',
};

export default function SneakersPage() {
  return <SneakersPageContent />;
}
