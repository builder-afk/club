import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthLink, AuthShell } from '@/components/auth/AuthShell';
import { LoginForm } from '@/components/auth/LoginForm';
import { getAccount, homeFor, safeNext } from '@/lib/auth';

export const metadata: Metadata = { title: 'Log in | Clubhouse', robots: { index: false } };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  const account = await getAccount();
  if (account) redirect(safeNext(next, homeFor(account.profile.role)));

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your Clubhouse customer or business account."
      footer={<>New here? <AuthLink href={next ? `/signup?next=${encodeURIComponent(next)}` : '/signup'}>Create an account</AuthLink></>}
    >
      <LoginForm
        next={safeNext(next, '') || undefined}
        notice={error === 'link' ? 'That link has expired or was already used. Please log in, or request a new one.' : undefined}
      />
    </AuthShell>
  );
}
