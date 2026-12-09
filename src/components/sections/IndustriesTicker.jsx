import React from 'react';

export default function IndustriesTicker() {
  const industries = [
    "MODA & RETAIL",
    "GASTRONOMÍA & RESTAURANTES",
    "BEAUTY & SKINCARE",
    "REAL ESTATE & ARQUITECTURA",
    "E-COMMERCE & PRODUCTOS",
    "SALUD & WELLNESS",
    "MARCAS PERSONALES",
    "TECH & STARTUPS",
  ];

  const repeated = [...industries, ...industries, ...industries];

  return (
    <div className="relative w-full overflow-hidden bg-navy-900 text-beige-light border-y border-gold/20 py-4 sm:py-5 select-none">
      {/* Edge gradient fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-navy-900 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-navy-900 to-transparent z-10 pointer-events-none" />

      {/* Ticker Track */}
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((industry, idx) => (
          <div key={idx} className="flex items-center mx-4 sm:mx-6 shrink-0">
            <span className="font-mono text-xs sm:text-sm font-semibold tracking-widest text-beige-light/75 uppercase hover:text-gold transition-colors">
              {industry}
            </span>
            <span className="ml-4 sm:ml-6 text-gold/40 text-xs">
              ✦
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
