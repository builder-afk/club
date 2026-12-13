import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthLink, AuthShell } from '@/components/auth/AuthShell';
import { SignupForm } from '@/components/auth/SignupForm';
import { getAccount, homeFor } from '@/lib/auth';

export const metadata: Metadata = { title: 'Create account | Clubhouse', robots: { index: false } };

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const account = await getAccount();
  if (account) redirect(homeFor(account.profile.role));

  return (
    <AuthShell
      title="Create your account"
      subtitle="Shop as a customer, or sell your brand’s products on Clubhouse."
      footer={<>Already have an account? <AuthLink href="/login">Log in</AuthLink></>}
    >
      <SignupForm initialType={type === 'business' ? 'business' : 'customer'} />
    </AuthShell>
  );
}
