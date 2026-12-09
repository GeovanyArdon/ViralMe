import React from 'react';
import { differentiatorsData } from '../../data/differentiatorsData';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function Differentiator() {
  return (
    <section
      id="diferenciador"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-navy-900 text-beige-light bg-grain overflow-hidden border-t border-gold/20"
    >
      {/* Subtle Ambient Gold Aura */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[30rem] h-[30rem] bg-gold/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Clean Title & CTA (5 cols) */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-3">
              // ¿Por qué Viral Me?
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight leading-[1.05] text-beige-light mb-5">
              Contenido con <span className="text-gold">intención</span>, no relleno.
            </h2>
            <p className="text-sm sm:text-base text-beige-light/75 leading-relaxed mb-8">
              Hacemos que tu marca se vea profesional en redes sin complicarte la vida. Estrategia clara, buena producción y acompañamiento real.
            </p>
            <Button
              href={AGENCY_CONFIG.whatsapp.getLink()}
              target="_blank"
              variant="primary"
              size="md"
              icon={true}
            >
              Hablemos por WhatsApp
            </Button>
          </div>

          {/* Right Column: 3 Crisp Pillars (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            {differentiatorsData.map((item) => (
              <div
                key={item.number}
                className="p-6 rounded-2xl bg-navy-950/80 border border-gold/20 hover:border-gold/50 transition-all duration-300 flex items-start gap-5"
              >
                <span className="w-10 h-10 rounded-full bg-navy-900 border border-gold/30 flex items-center justify-center font-mono text-xs font-bold text-gold shrink-0">
                  {item.number}
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold uppercase text-beige-light mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-beige-light/70 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
