'use client';

import React from 'react';
import { QuantityControl } from './QuantityControl';
import { PriceTag } from './PriceTag';

interface CartItemProps {
  id: string;
  name: string;
  variant?: string;
  price: number;
  quantity: number;
  image: string;
  onQuantityChange?: (id: string, quantity: number) => void;
  onRemove?: (id: string) => void;
  className?: string;
}

function XIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function CartItem({
  id,
  name,
  variant,
  price,
  quantity,
  image,
  onQuantityChange,
  onRemove,
  className = '',
}: CartItemProps) {
  return (
    <li
      className={[
        'flex gap-3 py-4',
        'border-b border-[#f5f5f5] last:border-b-0',
        className,
      ].join(' ')}
    >
      {/* Image */}
      <div className="w-16 h-16 shrink-0 rounded-lg overflow-hidden bg-[#f0fff8]">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="flex flex-col flex-1 min-w-0 gap-1">
        <div className="flex items-start justify-between gap-2">
          <h4
            className="font-semibold text-[#0d0d0d] text-base leading-tight"
            style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
          >
            {name}
          </h4>
          <button
            onClick={() => onRemove?.(id)}
            aria-label={`Eliminar ${name} del carrito`}
            className="shrink-0 p-1 rounded text-[#8c8c8c] hover:text-[#e53e3e] hover:bg-[#fff5f5] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e53e3e]"
          >
            <XIcon />
          </button>
        </div>

        {variant && (
          <p className="text-xs text-[#6b6b6b]">{variant}</p>
        )}

        <div className="flex items-center justify-between mt-auto pt-1">
          <QuantityControl
            value={quantity}
            onChange={(q) => onQuantityChange?.(id, q)}
            onRemove={() => onRemove?.(id)}
          />
          <PriceTag price={(price * quantity).toFixed(2)} />
        </div>
      </div>
    </li>
  );
}
