import React from 'react';

type BadgeVariant = 'promo' | 'new' | 'category' | 'soldout' | 'hot';
type BadgeSize = 'xs' | 'sm' | 'md';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  promo:    'bg-[#ffd600] text-[#0d0d0d]',
  new:      'bg-[#00a84f] text-white',
  category: 'bg-[#f5f5f5] text-[#4a4a4a]',
  soldout:  'bg-[#cccccc] text-[#8c8c8c]',
  hot:      'bg-[#ff5722] text-white',
};

const sizeStyles: Record<BadgeSize, string> = {
  xs: 'text-[10px] px-1.5 py-0.5 rounded-sm',
  sm: 'text-xs px-2 py-0.5 rounded-full',
  md: 'text-sm px-3 py-1 rounded-full',
};

export function Badge({
  variant = 'category',
  size = 'sm',
  children,
  className = '',
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center font-semibold leading-none whitespace-nowrap',
        variantStyles[variant],
        sizeStyles[size],
        className,
      ].join(' ')}
    >
      {children}
    </span>
  );
}
