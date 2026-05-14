'use client';

import React, { useEffect, useRef, useState } from 'react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  id?: string;
  type?: ToastType;
  title: string;
  message?: string;
  duration?: number;
  onDismiss?: () => void;
}

const typeConfig: Record<ToastType, { bar: string; icon: string; label: string }> = {
  success: { bar: 'bg-[#00a84f]', icon: '✓', label: 'Éxito' },
  error:   { bar: 'bg-[#e53e3e]', icon: '✕', label: 'Error' },
  warning: { bar: 'bg-[#ffd600]', icon: '⚠', label: 'Aviso' },
  info:    { bar: 'bg-[#3182ce]', icon: 'ℹ', label: 'Info' },
};

export function Toast({
  type = 'success',
  title,
  message,
  duration = 4000,
  onDismiss,
}: ToastProps) {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const config = typeConfig[type];

  useEffect(() => {
    // Trigger enter animation on next frame
    const frame = requestAnimationFrame(() => setVisible(true));
    if (duration > 0) {
      timerRef.current = setTimeout(dismiss, duration);
    }
    return () => {
      cancelAnimationFrame(frame);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [duration]);

  function dismiss() {
    setVisible(false);
    setTimeout(() => onDismiss?.(), 250);
  }

  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className={[
        'flex items-start gap-3',
        'min-w-[280px] max-w-[360px] w-full',
        'bg-white rounded-xl p-4',
        'shadow-[0_16px_48px_rgb(0,0,0,0.18)]',
        'border border-[#f5f5f5]',
        'transition-all duration-[350ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        visible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-4',
      ].join(' ')}
    >
      {/* Color bar */}
      <div className={`w-1 self-stretch rounded-full shrink-0 ${config.bar}`} aria-hidden="true" />

      {/* Icon */}
      <span
        aria-label={config.label}
        className="text-base leading-none mt-0.5 shrink-0"
      >
        {config.icon}
      </span>

      {/* Content */}
      <div className="flex flex-col gap-0.5 flex-1 min-w-0">
        <p className="font-semibold text-[#0d0d0d] text-sm leading-snug">{title}</p>
        {message && (
          <p className="text-xs text-[#6b6b6b] leading-relaxed">{message}</p>
        )}
      </div>

      {/* Close */}
      <button
        onClick={dismiss}
        aria-label="Cerrar notificación"
        className="shrink-0 p-1 -mr-1 -mt-1 rounded text-[#8c8c8c] hover:text-[#0d0d0d] hover:bg-[#f5f5f5] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a84f]"
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}

/* ── ToastContainer ──────────────────────────────────────────── */

export interface ToastData {
  id: string;
  type?: ToastType;
  title: string;
  message?: string;
  duration?: number;
}

interface ToastContainerProps {
  toasts: ToastData[];
  onDismiss: (id: string) => void;
}

export function ToastContainer({ toasts, onDismiss }: ToastContainerProps) {
  return (
    <div
      aria-label="Notificaciones"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:right-4 sm:left-auto left-4"
    >
      {toasts.slice(0, 3).map((t) => (
        <Toast key={t.id} {...t} onDismiss={() => onDismiss(t.id)} />
      ))}
    </div>
  );
}
