import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Badge } from './Badge';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  hindiTitle?: string;
  description?: string;
  badge?: string;
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
  className?: string;
  action?: React.ReactNode;
}

export function SectionHeader({
  kicker,
  title,
  hindiTitle,
  description,
  badge,
  align = 'center',
  theme = 'light',
  className,
  action,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div
      className={twMerge(
        clsx('flex flex-col max-w-3xl mb-12 sm:mb-16', alignStyles[align], className)
      )}
    >
      {(kicker || badge) && (
        <div className="flex items-center gap-3 mb-3.5">
          {kicker && (
            <span
              className={clsx(
                'text-xs uppercase tracking-[0.25em] font-semibold',
                isDark ? 'text-[#C5A059]' : 'text-[#144A37]'
              )}
            >
              {kicker}
            </span>
          )}
          {badge && (
            <Badge
              variant={isDark ? 'gold' : 'emerald'}
              size="sm"
            >
              {badge}
            </Badge>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1">
        <h2
          className={clsx(
            'text-3xl sm:text-4xl md:text-5xl font-serif-editorial font-normal tracking-tight leading-[1.15]',
            isDark ? 'text-[#FAF8F5]' : 'text-[#131B17]'
          )}
        >
          {title}
        </h2>
        {hindiTitle && (
          <span
            className={clsx(
              'text-base sm:text-lg font-devanagari font-normal mt-0.5',
              isDark ? 'text-[#C5A059]/80' : 'text-[#828E87]'
            )}
          >
            {hindiTitle}
          </span>
        )}
      </div>

      {description && (
        <p
          className={clsx(
            'text-sm sm:text-base font-light leading-relaxed mt-4 max-w-2xl',
            isDark ? 'text-[#DCD4C7]/80' : 'text-[#525D57]'
          )}
        >
          {description}
        </p>
      )}

      {action && <div className="mt-6">{action}</div>}

      <div
        className={clsx(
          'w-12 h-[1px] mt-6',
          isDark ? 'bg-[#C5A059]/40' : 'bg-[#C5A059]/60',
          align === 'center' ? 'mx-auto' : ''
        )}
      />
    </div>
  );
}
