import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { isSupabaseConfigured } from '@/lib/supabase/config';

/** Page frame for the login, sign-up and password pages. */
export function AuthShell({ title, subtitle, children, footer }: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col">
      <Navbar />
      <main className="flex-1 w-full px-4 py-12 sm:py-16">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-neutral-500">{subtitle}</p>}
          {!isSupabaseConfigured && (
            <p role="status" className="mt-6 rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
              Accounts aren’t switched on yet. Add the Supabase keys to <code>.env.local</code> (see <code>.env.example</code>).
            </p>
          )}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-8 text-sm text-neutral-600 text-center">{footer}</div>}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-neutral-900 underline underline-offset-4 hover:no-underline">
      {children}
    </Link>
  );
}
