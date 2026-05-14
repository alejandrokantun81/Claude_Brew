'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { menuItems, CATEGORIES, getItemsByCategory, type MenuCategory } from '../data/menu';
import { ProductCard } from '../components/ProductCard';
import { CategoryChip } from '../components/CategoryChip';
import { SectionHeader } from '../components/SectionHeader';

const MENU_HERO = '/images/hero/menu-hero.webp';

const CATEGORY_ICONS: Record<MenuCategory, string> = {
  'Bebidas Espresso': '☕',
  'Bebidas Frías': '🧊',
  'Pasteles': '🥐',
  'Sándwiches': '🥪',
};

const NAV_OFFSET = 64 + 57 + 12; // navbar + chip bar + gap

function slugify(s: string) {
  return s.toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[áàä]/g, 'a')
    .replace(/[éèë]/g, 'e')
    .replace(/[íìï]/g, 'i')
    .replace(/[óòö]/g, 'o')
    .replace(/[úùü]/g, 'u')
    .replace(/[ñ]/g, 'n');
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | 'Todos'>('Todos');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const chipBarRef = useRef<HTMLDivElement>(null);

  // Update active chip based on scroll position
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    CATEGORIES.forEach((cat) => {
      const el = sectionRefs.current[cat];
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveCategory(cat);
        },
        { rootMargin: `-${NAV_OFFSET}px 0px -60% 0px`, threshold: 0 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  function scrollToCategory(cat: MenuCategory | 'Todos') {
    if (cat === 'Todos') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveCategory('Todos');
      return;
    }

    const el = sectionRefs.current[cat];
    if (!el) return;

    const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  // Scroll active chip into view in the chip bar
  useEffect(() => {
    if (!chipBarRef.current || activeCategory === 'Todos') return;
    const bar = chipBarRef.current;
    const activeChip = bar.querySelector('[data-active="true"]') as HTMLElement | null;
    if (activeChip) {
      activeChip.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    }
  }, [activeCategory]);

  return (
    <>
      {/* ── HERO ───────────────────────────────────────────────── */}
      <section className="relative h-56 md:h-72 flex items-end overflow-hidden">
        <Image
          src={MENU_HERO}
          alt="Nuestro menú"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(0,168,79,0.92) 0%, rgba(0,168,79,0.4) 60%, rgba(13,13,13,0.3) 100%)' }}
          aria-hidden="true"
        />
        <div className="relative z-10 px-6 md:px-12 pb-8 w-full">
          <p className="text-white/70 text-sm font-semibold tracking-widest uppercase mb-1" style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}>
            Coffee Grimm
          </p>
          <h1
            className="text-white leading-none uppercase"
            style={{
              fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
              fontSize: 'clamp(3rem, 10vw, 6rem)',
            }}
          >
            Nuestro Menú
          </h1>
        </div>
      </section>

      {/* ── CATEGORY CHIPS (sticky) ─────────────────────────────── */}
      <div className="sticky top-16 z-40 bg-white border-b border-[#e5e5e5] shadow-sm">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div
            ref={chipBarRef}
            className="flex gap-2 py-3 overflow-x-auto scrollbar-none"
            role="tablist"
            aria-label="Filtrar por categoría"
          >
            <CategoryChip
              label="Todos"
              isActive={activeCategory === 'Todos'}
              onClick={() => scrollToCategory('Todos')}
            />
            {CATEGORIES.map((cat) => (
              <CategoryChip
                key={cat}
                label={cat}
                icon={CATEGORY_ICONS[cat]}
                isActive={activeCategory === cat}
                onClick={() => scrollToCategory(cat)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── MENU SECTIONS — always all visible ─────────────────── */}
      <div className="bg-white max-w-6xl mx-auto w-full px-6 py-12 flex flex-col gap-20">
        {CATEGORIES.map((cat) => {
          const items = getItemsByCategory(cat);
          return (
            <section
              key={cat}
              ref={(el) => { sectionRefs.current[cat] = el; }}
              id={slugify(cat)}
              aria-labelledby={`heading-${slugify(cat)}`}
            >
              <SectionHeader
                title={cat}
                subtitle={`${items.length} opciones disponibles`}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {items.map((item) => (
                  <ProductCard
                    key={item.id}
                    id={item.id}
                    name={item.name}
                    description={item.description}
                    price={item.price}
                    image={item.image}
                    badge={
                      item.badge === 'Popular'
                        ? 'hot'
                        : item.badge === 'Favorito de la casa'
                          ? 'new'
                          : undefined
                    }
                    badgeLabel={item.badge}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ── BOTTOM CTA ─────────────────────────────────────────── */}
      <section className="bg-[#f0fff8] py-16 px-6 text-center">
        <p
          className="text-[#00a84f] font-bold text-2xl mb-4"
          style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
        >
          ¿No encuentras lo que buscas?
        </p>
        <p className="text-[#6b6b6b] text-base mb-6 max-w-md mx-auto">
          Pregunta a nuestros baristas. Nos adaptamos a tus preferencias y alergias.
        </p>
        <a
          href="/"
          className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[#00a84f] text-white font-semibold text-sm hover:bg-[#00c959] transition-colors duration-200 shadow-[0_4px_12px_rgb(0,168,79,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a84f]"
        >
          Reservar Mesa
        </a>
      </section>
    </>
  );
}
