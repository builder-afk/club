import type { Metadata } from 'next';
import { AuthLink, AuthShell } from '@/components/auth/AuthShell';
import { NewPasswordForm } from '@/components/auth/PasswordForms';
import { homeFor, requireAccount } from '@/lib/auth';

export const metadata: Metadata = { title: 'Change password | Clubhouse', robots: { index: false } };

export default async function ChangePasswordPage() {
  const account = await requireAccount('/account/password');
  return (
    <AuthShell
      title="Change password"
      subtitle={`Signed in as ${account.email}`}
      footer={<AuthLink href={homeFor(account.profile.role)}>Back to your account</AuthLink>}
    >
      <NewPasswordForm />
    </AuthShell>
  );
}
