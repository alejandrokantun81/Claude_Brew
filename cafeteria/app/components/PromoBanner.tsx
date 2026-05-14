import React from 'react';

type BannerVariant = 'hero' | 'inline' | 'story';

interface PromoBannerProps {
  title: string;
  subtitle?: string;
  date?: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
  variant?: BannerVariant;
  className?: string;
}

function CoffeeBeanDecor() {
  const seeds = [
    { top: '8%',  left: '5%',  size: 40, rotate: -20 },
    { top: '15%', right: '8%', size: 32, rotate: 45 },
    { top: '65%', left: '3%',  size: 24, rotate: 10 },
    { top: '75%', right: '5%', size: 36, rotate: -35 },
    { top: '40%', left: '88%', size: 28, rotate: 60 },
  ] as const;

  return (
    <>
      {seeds.map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute select-none pointer-events-none opacity-70 text-2xl"
          style={{
            top: s.top,
            left: 'left' in s ? s.left : undefined,
            right: 'right' in s ? s.right : undefined,
            fontSize: s.size,
            transform: `rotate(${s.rotate}deg)`,
          }}
        >
          ☕
        </span>
      ))}
    </>
  );
}

export function PromoBanner({
  title,
  subtitle,
  date,
  image,
  ctaLabel,
  ctaHref,
  variant = 'hero',
  className = '',
}: PromoBannerProps) {
  const isHero = variant === 'hero';
  const isStory = variant === 'story';

  return (
    <section
      className={[
        'relative overflow-hidden bg-[#00a84f]',
        isHero ? 'min-h-[480px] md:min-h-[560px]' : '',
        isStory ? 'aspect-[9/16] max-w-sm rounded-3xl' : 'rounded-2xl',
        className,
      ].join(' ')}
      aria-label={`Promoción: ${title}`}
    >
      {/* Decorative blobs */}
      <span aria-hidden="true" className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-[#00c959] opacity-40" />
      <span aria-hidden="true" className="absolute -bottom-16 -right-8 w-64 h-64 rounded-full bg-[#008a40] opacity-30" />

      <CoffeeBeanDecor />

      {/* Product image */}
      <div className={[
        'absolute',
        isHero
          ? 'bottom-0 right-4 md:right-12 w-56 md:w-80 h-auto'
          : isStory
            ? 'bottom-16 right-4 w-40 h-auto'
            : 'bottom-0 right-6 w-40 h-auto',
      ].join(' ')}>
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-contain drop-shadow-2xl"
        />
      </div>

      {/* Content */}
      <div className={[
        'relative z-10 flex flex-col',
        isHero ? 'p-8 md:p-12 max-w-lg' : 'p-6 max-w-xs',
      ].join(' ')}>
        {date && (
          <span className="inline-flex self-start mb-3 px-3 py-1 rounded-full bg-[#ffd600] text-[#0d0d0d] text-sm font-bold">
            {date}
          </span>
        )}

        <h2
          className={[
            'text-white leading-none uppercase',
            isHero ? 'text-7xl md:text-8xl' : isStory ? 'text-6xl' : 'text-5xl',
          ].join(' ')}
          style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
        >
          {title}
        </h2>

        {subtitle && (
          <p
            className={[
              'text-white/80 mt-2 font-semibold',
              isHero ? 'text-2xl' : 'text-lg',
            ].join(' ')}
            style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
          >
            {subtitle}
          </p>
        )}

        {ctaLabel && ctaHref && (
          <a
            href={ctaHref}
            className={[
              'mt-6 self-start inline-flex items-center gap-2',
              'px-6 py-3 rounded-full',
              'bg-white text-[#00a84f]',
              'font-bold text-base',
              'shadow-[3px_3px_0px_0px_#004d23]',
              'hover:shadow-[5px_5px_0px_0px_#004d23] hover:-translate-x-0.5 hover:-translate-y-0.5',
              'active:translate-x-0 active:translate-y-0 active:shadow-[1px_1px_0px_0px_#004d23]',
              'transition-all duration-150',
            ].join(' ')}
          >
            {ctaLabel}
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>
    </section>
  );
}
