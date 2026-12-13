import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Heart, KeyRound, ShoppingBag } from 'lucide-react';
import { AccountFrame, Panel } from '@/components/dashboard/AccountFrame';
import { ProfileForm } from '@/components/dashboard/ProfileForm';
import { requireAccount } from '@/lib/auth';

export const metadata: Metadata = { title: 'My account | Clubhouse', robots: { index: false } };

const LINKS = [
  { href: '/bag', label: 'My bag', blurb: 'Review and order on WhatsApp', Icon: ShoppingBag },
  { href: '/collections', label: 'Shop collections', blurb: 'Tap the heart on any product to save it', Icon: Heart },
  { href: '/account/password', label: 'Change password', blurb: 'Keep your account secure', Icon: KeyRound },
];

export default async function AccountPage() {
  const account = await requireAccount('/account');
  if (account.profile.role !== 'customer') redirect('/dashboard?tab=profile');
  const firstName = account.profile.full_name.split(' ')[0] || 'there';

  return (
    <AccountFrame account={account} title={`Hi, ${firstName}`} subtitle={account.email}>
      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        <Panel title="Your details" description="Used when you order or book a trial with us.">
          <ProfileForm profile={account.profile} email={account.email} />
        </Panel>
        <div className="space-y-3">
          {LINKS.map(({ href, label, blurb, Icon }) => (
            <Link key={href} href={href} className="flex items-center gap-4 rounded-2xl border border-neutral-200 bg-white p-4 hover:border-neutral-900 transition-colors">
              <span className="grid place-items-center w-10 h-10 rounded-full bg-neutral-100"><Icon className="w-4 h-4" aria-hidden /></span>
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-xs text-neutral-500">{blurb}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </AccountFrame>
  );
}
