'use client';

import React from 'react';

interface CategoryChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  className?: string;
}

export function CategoryChip({
  label,
  icon,
  isActive = false,
  className = '',
  ...rest
}: CategoryChipProps) {
  return (
    <button
      type="button"
      data-active={isActive ? 'true' : 'false'}
      {...rest}
      className={[
        'inline-flex items-center gap-2',
        'h-10 px-4 rounded-full',
        'text-sm font-medium',
        'border-2',
        'transition-all duration-200 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00a84f]',
        'whitespace-nowrap select-none',
        isActive
          ? 'bg-[#00a84f] text-white border-[#00a84f]'
          : 'bg-transparent text-[#4a4a4a] border-[#e5e5e5] hover:bg-[#e6fff0] hover:border-[#00a84f] hover:text-[#006b31]',
        className,
      ].join(' ')}
    >
      {icon && <span className="shrink-0 text-base leading-none">{icon}</span>}
      {label}
    </button>
  );
}
