import React from 'react';

interface SkeletonProps {
  className?: string;
  'aria-label'?: string;
}

function SkeletonBase({ className = '', 'aria-label': label }: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label={label ?? 'Cargando…'}
      className={[
        'skeleton rounded',
        className,
      ].join(' ')}
    />
  );
}

export function SkeletonText({ lines = 1, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`} role="status" aria-label="Cargando texto…">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton h-4 rounded-sm"
          style={{ width: i === lines - 1 && lines > 1 ? '70%' : '100%' }}
        />
      ))}
    </div>
  );
}

export function SkeletonProductCard({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm ${className}`}
      role="status"
      aria-label="Cargando producto…"
    >
      <div className="skeleton aspect-[4/3] w-full" />
      <div className="p-4 flex flex-col gap-3">
        <div className="skeleton h-6 w-3/4 rounded-sm" />
        <div className="skeleton h-4 w-full rounded-sm" />
        <div className="skeleton h-4 w-2/3 rounded-sm" />
        <div className="flex items-center justify-between mt-2">
          <div className="skeleton h-8 w-20 rounded-sm" />
          <div className="skeleton h-10 w-28 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonCartItem({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex gap-3 py-4 border-b border-[#f5f5f5] ${className}`}
      role="status"
      aria-label="Cargando artículo…"
    >
      <div className="skeleton w-16 h-16 rounded-lg shrink-0" />
      <div className="flex flex-col flex-1 gap-2">
        <div className="skeleton h-4 w-1/2 rounded-sm" />
        <div className="skeleton h-3 w-1/3 rounded-sm" />
        <div className="skeleton h-8 w-full rounded-full mt-auto" />
      </div>
    </div>
  );
}

export function SkeletonAvatar({ size = 40, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      className={`skeleton rounded-full shrink-0 ${className}`}
      style={{ width: size, height: size }}
      role="status"
      aria-label="Cargando avatar…"
    />
  );
}

export function SkeletonBadge({ className = '' }: { className?: string }) {
  return <div className={`skeleton h-6 w-16 rounded-full ${className}`} role="status" aria-label="Cargando…" />;
}

/* Skeleton grid — convenience wrapper */
export function SkeletonProductGrid({ count = 4, className = '' }: { count?: number; className?: string }) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonProductCard key={i} />
      ))}
    </div>
  );
}
