'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavBarProps {
  cartCount?: number;
  onCartClick?: () => void;
  onSearchClick?: () => void;
}

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/menu', label: 'Menú' },
  { href: '/nosotros', label: 'Nosotros' },
];

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
      <line x1="3" y1="6" x2="21" y2="6" />
      <path d="M16 10a4 4 0 01-8 0" />
    </svg>
  );
}

export function NavBar({
  cartCount = 0,
  onCartClick,
  onSearchClick,
}: NavBarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > lastScrollY.current && y > 80);
      lastScrollY.current = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  return (
    <>
      <header
        className={[
          'fixed top-0 inset-x-0 z-50',
          'h-16 flex items-center',
          'bg-[#00a84f] text-white',
          'px-4 md:px-8',
          'transition-all duration-300 ease-out',
          scrolled ? 'shadow-[0_8px_24px_rgb(0,0,0,0.14)]' : '',
          hidden ? '-translate-y-full' : 'translate-y-0',
        ].join(' ')}
      >
        {/* Hamburger toggle */}
        <button
          onClick={() => setDrawerOpen((o) => !o)}
          aria-label={drawerOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={drawerOpen}
          className="p-2 -ml-2 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        >
          {drawerOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="mx-auto text-3xl tracking-widest text-white select-none hover:opacity-80 transition-opacity duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50 rounded"
          style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
          aria-label="Claude Brew — Inicio"
        >
          CLAUDE BREW
        </Link>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <Link
            href="/menu"
            onClick={onSearchClick}
            aria-label="Buscar en el menú"
            className="p-2 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <SearchIcon />
          </Link>

          <button
            onClick={onCartClick}
            aria-label={`Carrito, ${cartCount} artículo${cartCount !== 1 ? 's' : ''}`}
            className="relative p-2 rounded-full hover:bg-white/15 active:bg-white/25 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          >
            <CartIcon />
            {cartCount > 0 && (
              <span
                className={[
                  'absolute -top-0.5 -right-0.5',
                  'min-w-[18px] h-[18px] px-1',
                  'rounded-full bg-[#ffd600] text-[#0d0d0d]',
                  'text-[10px] font-bold leading-none',
                  'flex items-center justify-center',
                  'animate-[bounce_0.3s_cubic-bezier(0.68,-0.55,0.265,1.55)]',
                ].join(' ')}
                aria-hidden="true"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Backdrop */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          aria-hidden="true"
          onClick={() => setDrawerOpen(false)}
        />
      )}

      {/* Drawer */}
      <nav
        aria-label="Navegación principal"
        className={[
          'fixed top-0 left-0 z-40 h-full w-72 max-w-[85vw]',
          'bg-[#0d0d0d] text-white',
          'flex flex-col',
          'transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
          drawerOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {/* Drawer header */}
        <div className="h-16 flex items-center px-6 bg-[#00a84f] shrink-0">
          <span
            className="text-2xl tracking-widest text-white"
            style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
          >
            CLAUDE BREW
          </span>
        </div>

        {/* Nav links */}
        <ul className="flex flex-col px-4 py-6 gap-1">
          {NAV_LINKS.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={[
                    'flex items-center h-12 px-4 rounded-xl text-lg font-semibold transition-colors duration-150',
                    active
                      ? 'bg-[#00a84f] text-white'
                      : 'text-white/80 hover:bg-white/10 hover:text-white',
                  ].join(' ')}
                  style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Divider */}
        <div className="mx-6 border-t border-white/10" />

        {/* CTA */}
        <div className="px-6 py-6">
          <Link
            href="/"
            className="flex items-center justify-center h-12 rounded-full bg-[#ffd600] text-[#0d0d0d] font-bold text-base hover:bg-[#ffe000] active:scale-95 transition-all duration-200 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)]"
            style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
          >
            Reservar Mesa
          </Link>
        </div>

        {/* Footer note */}
        <p className="mt-auto px-6 pb-8 text-xs text-white/30">
          Café de Especialidad · Mérida, Yucatán
        </p>
      </nav>
    </>
  );
}
