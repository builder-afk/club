'use client';

import { useFormStatus } from 'react-dom';

/** A submit button that asks before doing something that can't be undone. */
export function ConfirmButton({ message, label, className, children }: { message: string; label?: string; className?: string; children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={label}
      className={className}
      onClick={(e) => { if (!window.confirm(message)) e.preventDefault(); }}
    >
      {children}
    </button>
  );
}
