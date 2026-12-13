import type { Metadata } from 'next';
import { TryOn } from '@/components/sections/try-on/TryOn';

export const metadata: Metadata = {
  title: 'Try-on | Clubhouse',
  description: 'See the season’s jackets on the model, one after another.',
  alternates: { canonical: 'https://clubhouse.com/try-on' },
};

export default function TryOnPage() {
  return <TryOn />;
}
