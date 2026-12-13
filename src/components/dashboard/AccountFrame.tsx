import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { signOut } from '@/app/auth/actions';
import type { Account } from '@/lib/auth';

const ROLE_LABEL = { customer: 'Customer', business: 'Business', owner: 'Store owner' } as const;

export interface FrameTab { key: string; label: string; href: string; count?: number }

/** Shared frame for the customer account page and the business/owner dashboard. */
export function AccountFrame({ account, title, subtitle, tabs, active, children }: {
  account: Account;
  title: string;
  subtitle?: string;
  tabs?: FrameTab[];
  active?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 flex flex-col">
      <Navbar />
      <main className="flex-1 w-full">
        <div className="bg-white border-b border-neutral-200">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-neutral-900 text-white text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1">
                  {ROLE_LABEL[account.profile.role]}
                </span>
                <h1 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight break-words">{title}</h1>
                {subtitle && <p className="mt-1 text-sm text-neutral-500 break-words">{subtitle}</p>}
              </div>
              <form action={signOut}>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] hover:border-neutral-900">
                  <LogOut className="w-3.5 h-3.5" aria-hidden /> Log out
                </button>
              </form>
            </div>
            {tabs && (
              <nav aria-label="Sections" className="mt-6 -mb-px flex gap-6 overflow-x-auto [scrollbar-width:none]">
                {tabs.map((t) => (
                  <Link
                    key={t.key}
                    href={t.href}
                    aria-current={active === t.key ? 'page' : undefined}
                    className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition-colors ${
                      active === t.key ? 'border-neutral-900 text-neutral-900' : 'border-transparent text-neutral-500 hover:text-neutral-900'
                    }`}
                  >
                    {t.label}
                    {t.count !== undefined && (
                      <span className="ml-1.5 rounded-full bg-neutral-100 px-1.5 py-0.5 text-[11px] text-neutral-700">{t.count}</span>
                    )}
                  </Link>
                ))}
              </nav>
            )}
            {!tabs && <div className="h-8" />}
          </div>
        </div>
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
      </main>
      <Footer />
    </div>
  );
}

export function Panel({ title, description, action, children }: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          {description && <p className="mt-1 text-sm text-neutral-500">{description}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
