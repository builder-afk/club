import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'emerald' | 'burgundy' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  asLink?: boolean;
  href?: string;
  target?: string;
  rel?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  className,
  asLink = false,
  href,
  target,
  rel,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium tracking-wider uppercase transition-all duration-300 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden rounded-xs';

  const variantStyles = {
    primary:
      'bg-[#131B17] text-[#FAF8F5] hover:bg-[#144A37] active:scale-[0.99] border border-[#131B17] shadow-xs',
    secondary:
      'bg-[#F4EFE6] text-[#131B17] hover:bg-[#E6DFD3] active:scale-[0.99] border border-[#E6DFD3]',
    emerald:
      'bg-[#144A37] text-[#FAF8F5] hover:bg-[#0D3325] active:scale-[0.99] border border-[#144A37] shadow-xs',
    burgundy:
      'bg-[#144A37] text-[#FAF8F5] hover:bg-[#0D3325] active:scale-[0.99] border border-[#144A37] shadow-xs', // Fallback to emerald
    gold:
      'bg-[#C5A059] text-[#131B17] hover:bg-[#DFC794] active:scale-[0.99] border border-[#C5A059] shadow-xs font-semibold',
    outline:
      'bg-transparent text-[#131B17] border border-[#131B17] hover:bg-[#131B17] hover:text-[#FAF8F5] active:scale-[0.99]',
    ghost:
      'bg-transparent text-[#131B17] hover:text-[#144A37] hover:bg-[#F4EFE6]/70 active:scale-[0.99]',
  };

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-2 gap-1.5',
    md: 'text-xs px-5 py-3 gap-2 tracking-widest',
    lg: 'text-sm px-7 py-4 gap-2.5 tracking-widest',
  };

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (asLink && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      disabled={disabled}
      className={twMerge(clsx(baseStyles, variantStyles[variant], sizeStyles[size], className))}
      {...props}
    >
      {content}
    </button>
  );
}
