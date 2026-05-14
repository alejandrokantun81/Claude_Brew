'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getPopularItems } from './data/menu';
import { events } from './data/events';
import { ProductCard } from './components/ProductCard';
import { EventCard } from './components/EventCard';
import { SectionHeader } from './components/SectionHeader';
import { Modal } from './components/Modal';
import { ReservationForm } from './components/ReservationForm';
import { Toast, ToastData } from './components/Toast';

const HERO_IMAGE = '/images/hero/home-hero.webp';

export default function HomePage() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const popular = getPopularItems(6);

  function showToast(t: Omit<ToastData, 'id'>) {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { ...t, id }]);
  }

  function dismissToast(id: string) {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  function handleReservationSuccess() {
    setReservationOpen(false);
    showToast({
      type: 'success',
      title: '¡Reserva confirmada!',
      message: 'Te esperamos. Recibirás confirmación por WhatsApp.',
    });
  }

  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
        {/* Background */}
        <Image
          src={HERO_IMAGE}
          alt="Interior acogedor de Coffee Grimm"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(13,13,13,0.78) 0%, rgba(0,168,79,0.45) 100%)' }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 gap-6 max-w-3xl mx-auto">
          {/* Eyebrow */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/30 text-white/80 text-sm font-medium backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00c959] animate-pulse" aria-hidden="true" />
            Café de Especialidad · Mérida, Yucatán
          </span>

          {/* Title */}
          <h1
            className="text-white leading-none uppercase"
            style={{
              fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
              fontSize: 'clamp(4rem, 14vw, 9rem)',
            }}
          >
            Coffee
            <br />
            <span className="text-[#ffd600]">Grimm</span>
          </h1>

          {/* Sub */}
          <p
            className="text-white/80 text-lg md:text-xl max-w-lg leading-relaxed"
            style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
          >
            Donde cada taza cuenta una historia. Granos de origen, pasteles de
            obrador y momentos que no se olvidan.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white text-[#0d0d0d] font-bold text-base hover:bg-[#f5f5f5] active:scale-95 transition-all duration-200 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Ver Menú →
            </Link>
            <button
              onClick={() => setReservationOpen(true)}
              className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-[#ffd600] text-[#0d0d0d] font-bold text-base hover:bg-[#ffe000] active:scale-95 transition-all duration-200 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffd600]"
            >
              Reservar Mesa
            </button>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50" aria-hidden="true">
          <span className="text-xs tracking-widest uppercase">Desplaza</span>
          <svg className="animate-bounce" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </section>

      {/* ── POPULARES ─────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto w-full px-6 py-20">
        <SectionHeader
          title="Los Favoritos"
          subtitle="Lo que nuestros clientes piden una y otra vez."
          action={{ label: 'Ver todo el menú', href: '/menu' }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popular.map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              name={item.name}
              description={item.description}
              price={item.price}
              image={item.image}
              badge={item.badge === 'Popular' ? 'hot' : item.badge === 'Favorito de la casa' ? 'new' : undefined}
              badgeLabel={item.badge}
            />
          ))}
        </div>
      </section>

      {/* ── EVENTOS ───────────────────────────────────────────────── */}
      <section className="bg-[#f0fff8] py-20">
        <div className="max-w-6xl mx-auto w-full px-6">
          <SectionHeader
            title="Próximos Eventos"
            subtitle="Más que café — una comunidad que se reúne."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA RESERVA ───────────────────────────────────────────── */}
      <section className="bg-[#00a84f] py-20 px-6 text-center relative overflow-hidden">
        {/* Decorative blobs */}
        <span className="absolute -top-16 -left-16 w-56 h-56 rounded-full bg-[#00c959] opacity-30" aria-hidden="true" />
        <span className="absolute -bottom-20 -right-8 w-72 h-72 rounded-full bg-[#008a40] opacity-25" aria-hidden="true" />

        <div className="relative z-10 flex flex-col items-center gap-6 max-w-xl mx-auto">
          <h2
            className="text-white leading-none uppercase"
            style={{
              fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
            }}
          >
            ¿Listo para visitarnos?
          </h2>
          <p className="text-white/80 text-lg" style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}>
            Reserva tu mesa y asegura tu lugar. Te esperamos con el mejor café de Mérida.
          </p>
          <button
            onClick={() => setReservationOpen(true)}
            className="inline-flex items-center gap-2 h-14 px-10 rounded-full bg-white text-[#00a84f] font-bold text-lg hover:bg-[#f5f5f5] active:scale-95 transition-all duration-200 shadow-[5px_5px_0px_0px_#004d23] hover:shadow-[7px_7px_0px_0px_#004d23] hover:-translate-x-0.5 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Reservar Mesa
          </button>
        </div>
      </section>

      {/* ── MODAL RESERVA ─────────────────────────────────────────── */}
      <Modal
        isOpen={reservationOpen}
        onClose={() => setReservationOpen(false)}
        title="Reservar Mesa"
        size="large"
      >
        <ReservationForm onSuccess={handleReservationSuccess} />
      </Modal>

      {/* ── TOASTS ───────────────────────────────────────────────── */}
      <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 sm:right-4 sm:left-auto left-4">
        {toasts.slice(0, 3).map((t) => (
          <Toast key={t.id} {...t} onDismiss={() => dismissToast(t.id)} />
        ))}
      </div>
    </>
  );
}
