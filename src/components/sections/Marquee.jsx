import React from 'react';

export default function Marquee() {
  const items = [
    "CREATIVIDAD",
    "ESTRATEGIA",
    "CONTENIDO",
    "MARCAS",
    "IMPACTO",
    "VIRAL ME",
  ];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative w-full overflow-hidden bg-navy-950 text-beige-light border-y border-gold/25 py-6 sm:py-8 select-none"
      aria-label="Valores del estudio"
    >
      {/* Edge gradient fades for luxury depth */}
      <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-r from-navy-950 via-navy-950/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-36 bg-gradient-to-l from-navy-950 via-navy-950/80 to-transparent z-10 pointer-events-none" />

      {/* Marquee Track */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((text, idx) => (
          <div key={idx} className="flex items-center mx-5 sm:mx-8 shrink-0">
            <span
              className={`font-display text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-wider ${
                text === 'VIRAL ME'
                  ? 'text-gold text-glow-gold'
                  : text === 'IMPACTO'
                  ? 'text-beige-light underline decoration-gold decoration-2 underline-offset-8'
                  : 'text-beige-light/80 hover:text-beige-light'
              }`}
            >
              {text}
            </span>
            <span className="ml-5 sm:ml-8 font-mono text-gold/40 text-xl sm:text-3xl font-light">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
