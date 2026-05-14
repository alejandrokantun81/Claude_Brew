import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  action?: { label: string; href: string };
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  action,
  align = 'left',
  className = '',
}: SectionHeaderProps) {
  return (
    <div
      className={[
        'flex flex-col gap-1 mb-8',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      ].join(' ')}
    >
      <div className={`flex items-end justify-between w-full ${align === 'center' ? 'flex-col gap-2' : ''}`}>
        <h2
          className="font-bold text-[#00a84f] leading-tight"
          style={{
            fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
            fontSize: 'clamp(1.75rem, 4vw, 2.25rem)',
          }}
        >
          {title}
        </h2>
        {action && (
          <a
            href={action.href}
            className="shrink-0 text-sm font-semibold text-[#00a84f] hover:underline underline-offset-2 transition-colors duration-150"
          >
            {action.label} →
          </a>
        )}
      </div>
      {subtitle && (
        <p className="text-[#4a4a4a] text-base">{subtitle}</p>
      )}
    </div>
  );
}
