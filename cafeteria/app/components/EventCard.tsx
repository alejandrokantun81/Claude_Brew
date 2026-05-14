import React from 'react';
import Image from 'next/image';
import type { CafeEvent } from '../data/events';

interface EventCardProps {
  event: CafeEvent;
  className?: string;
}

export function EventCard({ event, className = '' }: EventCardProps) {
  return (
    <article
      className={[
        'group relative overflow-hidden rounded-2xl',
        'min-h-[340px] flex flex-col justify-end',
        'transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
        'hover:scale-[1.02] hover:shadow-[0_16px_48px_rgb(0,168,79,0.35)]',
        className,
      ].join(' ')}
    >
      {/* Background image */}
      <Image
        src={event.image}
        alt={event.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(13,13,13,0.92) 0%, rgba(13,13,13,0.4) 50%, rgba(13,13,13,0.1) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 p-6 flex flex-col gap-3">
        {/* Tag */}
        <span className="inline-flex self-start px-3 py-1 rounded-full bg-[#ffd600] text-[#0d0d0d] text-xs font-bold uppercase tracking-wider">
          {event.tag}
        </span>

        {/* Title */}
        <h3
          className="text-white text-4xl leading-none uppercase"
          style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
        >
          {event.title}
        </h3>

        {/* Description */}
        <p className="text-white/75 text-sm leading-relaxed line-clamp-2">
          {event.description}
        </p>

        {/* Schedule */}
        <div className="flex items-center gap-3 pt-1">
          <div className="flex items-center gap-1.5 text-white/90">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            <span className="text-sm font-semibold">{event.day}</span>
          </div>
          <span className="text-white/40">·</span>
          <div className="flex items-center gap-1.5 text-white/90">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            <span className="text-sm font-semibold">{event.time}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
