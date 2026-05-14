import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HERO_IMAGE      = '/images/hero/nosotros-hero.webp';
const FOUNDERS_IMAGE  = '/images/team/founders.webp';
const GALLERY_IMAGES  = [
  { src: '/images/gallery/gallery-1.webp', alt: 'Interior del café con luz cálida' },
  { src: '/images/gallery/gallery-2.webp', alt: 'Cappuccino preparado por nuestro barista' },
  { src: '/images/gallery/gallery-3.webp', alt: 'Croissants recién horneados' },
  { src: '/images/gallery/gallery-4.webp', alt: 'Rincón de trabajo acogedor' },
];

const VALUES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Calidad de Origen',
    body: 'Trabajamos directamente con productores de Chiapas, Oaxaca y Etiopía. Conocemos el nombre de cada finca, la altitud a la que crece el grano y quién lo cosecha.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 00-3-3.87" />
        <path d="M16 3.13a4 4 0 010 7.75" />
      </svg>
    ),
    title: 'Comunidad Local',
    body: 'Coffee Grimm nació del barrio de Santa Ana y para él existe. Apoyamos a artistas locales, colaboramos con panaderías de Mérida y guardamos una mesa para los vecinos de siempre.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Momentos que Importan',
    body: 'No vendemos café. Creamos el escenario para que las conversaciones importantes sucedan, los proyectos comiencen y los días empiecen bien.',
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────── */}
      <section className="relative h-72 md:h-96 flex items-end overflow-hidden">
        <Image
          src={HERO_IMAGE}
          alt="Interior de Coffee Grimm en Mérida"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(13,13,13,0.88) 0%, rgba(0,168,79,0.35) 60%, rgba(13,13,13,0.2) 100%)' }}
          aria-hidden="true"
        />
        <div className="relative z-10 px-6 md:px-16 pb-10 w-full">
          <p className="text-white/60 text-sm font-semibold tracking-widest uppercase mb-2" style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}>
            Desde 2019 · Mérida, Yucatán
          </p>
          <h1
            className="text-white leading-none uppercase"
            style={{
              fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
              fontSize: 'clamp(3rem, 10vw, 6rem)',
            }}
          >
            Nuestra Historia
          </h1>
        </div>
      </section>

      {/* ── FOUNDER STORY ────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto w-full px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Text */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-3">
              <span className="h-1 w-12 rounded-full bg-[#00a84f]" aria-hidden="true" />
              <span className="text-sm font-semibold text-[#00a84f] uppercase tracking-widest" style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}>
                Los fundadores
              </span>
            </div>

            <h2
              className="text-[#0d0d0d] leading-tight"
              style={{
                fontFamily: "var(--font-heading, Oswald, sans-serif)",
                fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                fontWeight: 700,
              }}
            >
              Sofia Grimm & Daniel Vargas
            </h2>

            <div className="flex flex-col gap-4 text-[#4a4a4a] leading-relaxed">
              <p>
                Todo comenzó con una taza y una pregunta. Sofia Grimm había regresado a Mérida después de tres años estudiando barismo en Barcelona, con la cabeza llena de procesos de extracción y el corazón lleno de nostalgia por los cafés de barrio que había conocido en Europa. Daniel Vargas, su pareja y arquitecto de profesión, llevaba meses convirtiendo su obsesión por la repostería en una serie de pasteles que los vecinos empezaban a pedir por encargo.
              </p>
              <p>
                En el verano de 2019, alquilaron un local en la calle 60 Norte, en el barrio de Santa Ana. El espacio olía a cal y tenía el piso de madera crujiente de las casas centenarias de Mérida. Daniel diseñó el interior con sus propias manos —la barra de concreto pulido, los estantes de madera de cedro, las lámparas tejidas de mimbre—. Sofia calibró cada grano y cada temperatura hasta que la primera taza salió exactamente como la imaginaba.
              </p>
              <p>
                Cinco años después, Coffee Grimm es el lugar donde los meridanos estudian, trabajan, se enamoran y celebran. Los viernes por la noche el micrófono está abierto para quien quiera cantar. Los sábados, el brunch congrega a familias enteras. Y cada mañana, sin excepción, Sofia o Daniel están detrás de la barra —porque un buen café siempre empieza con quién lo prepara.
              </p>
            </div>
          </div>

          {/* Photo */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#0d0d0d]">
              <Image
                src={FOUNDERS_IMAGE}
                alt="Sofia y Daniel, fundadores de Coffee Grimm"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-[#ffd600] rounded-2xl p-4 shadow-[5px_5px_0px_0px_#0d0d0d]">
              <p
                className="text-[#0d0d0d] leading-none uppercase text-3xl"
                style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
              >
                Desde
              </p>
              <p
                className="text-[#0d0d0d] leading-none text-5xl"
                style={{ fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)" }}
              >
                2019
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── VALORES ──────────────────────────────────────────────── */}
      <section className="bg-[#00a84f] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-white text-center leading-none uppercase mb-14"
            style={{
              fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
              fontSize: 'clamp(2.5rem, 7vw, 5rem)',
            }}
          >
            Lo que nos mueve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-7 flex flex-col gap-4 border border-white/20 hover:bg-white/15 transition-colors duration-200"
              >
                <div className="w-14 h-14 rounded-xl bg-[#ffd600] flex items-center justify-center text-[#0d0d0d]">
                  {v.icon}
                </div>
                <h3
                  className="text-white font-bold text-xl"
                  style={{ fontFamily: "var(--font-heading, Oswald, sans-serif)" }}
                >
                  {v.title}
                </h3>
                <p className="text-white/75 text-sm leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALERÍA ──────────────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto w-full px-6 py-20">
        <h2
          className="text-[#0d0d0d] leading-tight mb-10 text-center"
          style={{
            fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
            fontSize: 'clamp(2.5rem, 7vw, 4.5rem)',
          }}
        >
          Un Vistazo al Local
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={[
                'relative overflow-hidden rounded-2xl',
                i === 0 ? 'md:col-span-2 md:row-span-2 aspect-square' : 'aspect-square',
              ].join(' ')}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-[#f0fff8] py-20 px-6 text-center">
        <h2
          className="text-[#0d0d0d] leading-none uppercase mb-4"
          style={{
            fontFamily: "var(--font-display, 'Bebas Neue', Impact, sans-serif)",
            fontSize: 'clamp(2rem, 6vw, 4rem)',
          }}
        >
          Ven a conocernos
        </h2>
        <p className="text-[#4a4a4a] text-lg mb-8 max-w-md mx-auto">
          La mejor manera de conocer Coffee Grimm es con una taza en la mano.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-[#00a84f] text-white font-bold text-base hover:bg-[#00c959] active:scale-95 transition-all duration-200 shadow-[0_4px_12px_rgb(0,168,79,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00a84f]"
        >
          Reservar Mesa
        </Link>
      </section>
    </>
  );
}
