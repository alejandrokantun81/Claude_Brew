'use client';

import React, { useState } from 'react';
import { Badge } from './Badge';
import { PriceTag } from './PriceTag';

type CardVariant = 'default' | 'featured' | 'compact';
type BadgeType = 'new' | 'promo' | 'hot' | 'soldout';

interface ProductCardProps {
  id: string;
  name: string;
  description?: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: BadgeType;
  badgeLabel?: string;
  isFavorite?: boolean;
  variant?: CardVariant;
  onAddToCart?: (id: string) => void;
  onFavoriteToggle?: (id: string) => void;
  className?: string;
}

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? '#e53e3e' : 'none'}
      stroke={filled ? '#e53e3e' : 'currentColor'}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}

const badgeVariantMap: Record<BadgeType, 'new' | 'promo' | 'hot' | 'soldout'> = {
  new: 'new',
  promo: 'promo',
  hot: 'hot',
  soldout: 'soldout',
};

const defaultBadgeLabel: Record<BadgeType, string> = {
  new: 'Nuevo',
  promo: 'Promo',
  hot: 'Popular',
  soldout: 'Agotado',
};

export function ProductCard({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  badge,
  badgeLabel,
  isFavorite: initialFavorite = false,
  variant = 'default',
  onAddToCart,
  onFavoriteToggle,
  className = '',
}: ProductCardProps) {
  const [favorite, setFavorite] = useState(initialFavorite);
  const [added, setAdded] = useState(false);
  const isSoldOut = badge === 'soldout';

  function handleFavorite() {
    setFavorite((f) => !f);
    onFavoriteToggle?.(id);
  }

  function handleAdd() {
    if (isSoldOut) return;
    setAdded(true);
    onAddToCart?.(id);
    setTimeout(() => setAdded(false), 1200);
  }

  if (variant === 'compact') {
    return (
      <article
        className={[
          'flex gap-3 bg-white rounded-xl p-3',
          'shadow-[0_2px_8px_rgb(0,0,0,0.08)]',
          'transition-shadow duration-200',
          'hover:shadow-[0_4px_16px_rgb(0,0,0,0.12)]',
          className,
        ].join(' ')}
      >
        <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-[#f5f5f5]">
          <img src={image} alt={name} className="w-full h-full object-cover" />
          {badge && (
            <span className="absolute top-1 left-1">
              <Badge variant={badgeVariantMap[badge]} size="xs">
                {badgeLabel ?? defaultBadgeLabel[badge]}
              </Badge>
            </span>
          )}
        </div>
        <div className="flex flex-col justify-between flex-1 min-w-0 py-0.5">
          <div>
            <h3 className="font-semibold text-[#0d0d0d] text-sm leading-tight truncate" style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}>
              {name}
            </h3>
            {description && (
              <p className="text-xs text-[#6b6b6b] mt-0.5 line-clamp-2">{description}</p>
            )}
          </div>
          <div className="flex items-center justify-between mt-1">
            <PriceTag price={price} originalPrice={originalPrice} />
            <button
              onClick={handleAdd}
              disabled={isSoldOut}
              aria-label={`Añadir ${name} al carrito`}
              className="w-7 h-7 rounded-md bg-[#00a84f] text-white flex items-center justify-center hover:bg-[#00c959] active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <PlusIcon />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={[
        'group relative flex flex-col bg-white rounded-2xl overflow-hidden',
        'shadow-[0_4px_12px_rgb(0,0,0,0.10)]',
        'transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        'hover:scale-[1.02] hover:shadow-[5px_5px_0px_0px_#0d0d0d]',
        variant === 'featured' ? 'md:flex-row' : '',
        className,
      ].join(' ')}
    >
      {/* Image */}
      <div className={[
        'relative overflow-hidden bg-[#f0fff8]',
        variant === 'featured' ? 'md:w-1/2 aspect-square' : 'aspect-[4/3]',
      ].join(' ')}>
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Badge */}
        {badge && (
          <span className="absolute top-3 left-3">
            <Badge variant={badgeVariantMap[badge]} size="sm">
              {badgeLabel ?? defaultBadgeLabel[badge]}
            </Badge>
          </span>
        )}

        {/* Favorite */}
        <button
          onClick={handleFavorite}
          aria-label={favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
          className={[
            'absolute top-3 right-3',
            'w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm',
            'flex items-center justify-center',
            'shadow-sm transition-all duration-150',
            'hover:scale-110 active:scale-95',
            'text-[#4a4a4a]',
          ].join(' ')}
        >
          <HeartIcon filled={favorite} />
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3
          className="font-bold text-xl text-[#0d0d0d] leading-tight"
          style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
        >
          {name}
        </h3>
        {description && (
          <p className="text-sm text-[#6b6b6b] line-clamp-2 leading-relaxed">{description}</p>
        )}

        <div className="flex items-center justify-between mt-auto pt-2">
          <PriceTag
            price={price}
            originalPrice={originalPrice}
            variant={originalPrice ? 'offer' : 'default'}
          />
          <button
            onClick={handleAdd}
            disabled={isSoldOut}
            aria-label={`Añadir ${name} al carrito`}
            className={[
              'h-10 px-4 rounded-full text-sm font-semibold',
              'flex items-center gap-1.5',
              'transition-all duration-200',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a84f]',
              isSoldOut
                ? 'bg-[#f5f5f5] text-[#8c8c8c] cursor-not-allowed'
                : added
                  ? 'bg-[#00c959] text-white scale-95'
                  : 'bg-[#00a84f] text-white hover:bg-[#00c959] active:scale-95 shadow-[0_4px_12px_rgb(0,168,79,0.30)]',
            ].join(' ')}
          >
            {isSoldOut ? 'Agotado' : added ? '✓ Añadido' : <><PlusIcon /> Añadir</>}
          </button>
        </div>
      </div>
    </article>
  );
}
