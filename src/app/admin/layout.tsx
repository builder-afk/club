import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { requireAccount } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Admin Portal | Clubhouse',
  description: 'Restricted administrative control center for Clubhouse store operations.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Only the store owner's account may open the admin portal.
  const account = await requireAccount('/admin');
  if (account.profile.role !== 'owner') redirect('/dashboard');

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111827] antialiased selection:bg-neutral-900 selection:text-white">
      {children}
    </div>
  );
}
