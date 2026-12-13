import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'emerald' | 'gold' | 'burgundy' | 'charcoal' | 'ivory' | 'outline' | 'glass';
  size?: 'sm' | 'md';
  className?: string;
}

export function Badge({
  children,
  variant = 'emerald',
  size = 'md',
  className,
}: BadgeProps) {
  const variantStyles = {
    emerald: 'bg-[#144A37]/10 text-[#144A37] border-[#144A37]/25',
    burgundy: 'bg-[#144A37]/10 text-[#144A37] border-[#144A37]/25', // Clean fallback to emerald
    gold: 'bg-[#C5A059]/15 text-[#8F7142] border-[#C5A059]/30',
    charcoal: 'bg-[#131B17] text-[#FAF8F5] border-[#131B17]',
    ivory: 'bg-[#F4EFE6] text-[#131B17] border-[#E6DFD3]',
    outline: 'bg-transparent text-[#131B17] border-[#E6DFD3]',
    glass: 'bg-white/85 backdrop-blur-md text-[#131B17] border-white/60 shadow-xs',
  };

  const sizeStyles = {
    sm: 'text-[10px] tracking-wider px-2.5 py-0.5 font-medium uppercase',
    md: 'text-xs tracking-widest px-3 py-1 font-semibold uppercase',
  };

  return (
    <span
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1.5 border rounded-full transition-all duration-300',
          variantStyles[variant],
          sizeStyles[size],
          className
        )
      )}
    >
      {children}
    </span>
  );
}
