'use client';

import React, { useEffect, useRef, useState } from 'react';

interface QuantityControlProps {
  value?: number;
  min?: number;
  max?: number;
  onChange?: (value: number) => void;
  onRemove?: () => void;
  className?: string;
}

function TrashIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
      <path d="M10 11v6M14 11v6" />
      <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" />
    </svg>
  );
}

export function QuantityControl({
  value: controlled,
  min = 1,
  max = 99,
  onChange,
  onRemove,
  className = '',
}: QuantityControlProps) {
  const [value, setValue] = useState(controlled ?? min);
  const [bouncing, setBouncing] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (controlled !== undefined) setValue(controlled);
  }, [controlled]);

  function triggerBounce() {
    setBouncing(true);
    setTimeout(() => setBouncing(false), 200);
  }

  function decrement() {
    if (value <= min) {
      onRemove?.();
      return;
    }
    const next = value - 1;
    setValue(next);
    onChange?.(next);
    triggerBounce();
  }

  function increment() {
    if (value >= max) return;
    const next = value + 1;
    setValue(next);
    onChange?.(next);
    triggerBounce();
  }

  const btnBase = 'w-8 h-8 rounded-md flex items-center justify-center font-bold text-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a84f] select-none';

  return (
    <div className={`flex items-center gap-2 ${className}`} role="group" aria-label="Cantidad">
      <button
        onClick={decrement}
        aria-label={value <= min ? 'Eliminar artículo' : 'Reducir cantidad'}
        className={`${btnBase} bg-[#00a84f] text-white hover:bg-[#008a40] active:scale-90`}
      >
        {value <= min ? <TrashIcon /> : '−'}
      </button>

      <span
        aria-live="polite"
        aria-atomic="true"
        className={[
          'w-8 text-center font-bold text-lg text-[#0d0d0d] tabular-nums',
          'transition-transform duration-150',
          bouncing ? 'scale-125' : 'scale-100',
        ].join(' ')}
      >
        {value}
      </span>

      <button
        onClick={increment}
        disabled={value >= max}
        aria-label="Aumentar cantidad"
        className={`${btnBase} bg-[#00a84f] text-white hover:bg-[#008a40] active:scale-90 disabled:opacity-40 disabled:cursor-not-allowed`}
      >
        +
      </button>
    </div>
  );
}
