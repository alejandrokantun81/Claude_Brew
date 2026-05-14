import React from 'react';

type PriceTagVariant = 'default' | 'offer' | 'badge';

interface PriceTagProps {
  price: number | string;
  originalPrice?: number | string;
  currency?: string;
  variant?: PriceTagVariant;
  className?: string;
}

export function PriceTag({
  price,
  originalPrice,
  currency = '$',
  variant = 'default',
  className = '',
}: PriceTagProps) {
  if (variant === 'badge') {
    return (
      <div
        className={[
          'flex items-center justify-center',
          'w-16 h-16 rounded-full',
          'bg-[#ffd600]',
          'shadow-[3px_3px_0px_0px_#0d0d0d]',
          className,
        ].join(' ')}
      >
        <span className="font-[family-name:var(--font-display,'Bebas_Neue',Impact,sans-serif)] text-2xl text-[#0d0d0d] leading-none tracking-wide">
          {currency}{price}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-baseline gap-2 ${className}`}>
      {originalPrice && (
        <span className="text-sm text-[#adadad] line-through font-normal">
          {currency}{originalPrice}
        </span>
      )}
      <span
        className="leading-none text-[#0d0d0d]"
        style={{
          fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
          fontSize: variant === 'offer' ? '2rem' : '1.75rem',
        }}
      >
        {currency}{price}
      </span>
    </div>
  );
}
