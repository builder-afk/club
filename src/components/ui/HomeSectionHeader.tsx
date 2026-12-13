import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface HomeSectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: { href: string; label: string };
  className?: string;
}

/** One heading style for every home-page section: small label, bold title, optional link on the right. */
export function HomeSectionHeader({ eyebrow, title, description, action, className = '' }: HomeSectionHeaderProps) {
  return (
    <div
      className={`flex items-end justify-between gap-4 mb-8 sm:mb-10 pb-4 sm:pb-5 border-b border-neutral-200 ${className}`}
    >
      <div className="min-w-0">
        {eyebrow && (
          <span className="block text-[11px] uppercase font-mono tracking-[0.2em] text-neutral-500 mb-2">
            {eyebrow}
          </span>
        )}
        <h2 className="text-[28px] sm:text-4xl lg:text-[44px] font-bold tracking-tight text-neutral-950 leading-[1.05]">
          {title}
        </h2>
        {description && (
          <p className="text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">{description}</p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="group shrink-0 inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-neutral-800 hover:text-black py-2 border-b border-neutral-900/30 hover:border-black transition-colors"
        >
          <span>{action.label}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
