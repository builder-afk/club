import type { Metadata } from 'next';
import { AuthLink, AuthShell } from '@/components/auth/AuthShell';
import { ForgotPasswordForm } from '@/components/auth/PasswordForms';

export const metadata: Metadata = { title: 'Reset password | Clubhouse', robots: { index: false } };

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      subtitle="We’ll email you a link to choose a new one."
      footer={<AuthLink href="/login">Back to log in</AuthLink>}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
