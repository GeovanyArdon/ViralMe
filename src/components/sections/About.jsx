import React from 'react';
import SectionHeader from '../common/SectionHeader';
import { Camera, Sparkles, Layers, Eye, Film, ArrowUpRight } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config';
import Button from '../common/Button';

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-navy-900 text-beige-light bg-grain overflow-hidden"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/2 -left-20 w-96 h-96 bg-gold/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 sm:mb-20">
          <SectionHeader
            number="01"
            badge="Manifiesto del Estudio"
            title="Las marcas no necesitan más contenido. Necesitan contenido que importe."
            subtitle="El ruido digital abunda. Lo que escasea es la intención, la estética cuidada y la capacidad de detener el scroll con un mensaje que trascienda."
            theme="dark"
          />
        </div>

        {/* Editorial Asymmetrical Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Glassmorphic Manifesto Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="p-8 sm:p-10 rounded-3xl bg-navy-850/80 border border-gold/30 shadow-2xl backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors pointer-events-none" />

              <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-4">
                // Nuestra Esencia & Visión
              </span>

              <p className="font-display text-xl sm:text-2xl font-bold leading-snug mb-6 text-beige-light">
                Somos un estudio creativo enfocado en ayudar a las marcas a destacar en el entorno digital.
              </p>

              <p className="text-sm sm:text-base text-beige-light/80 leading-relaxed font-sans mb-8">
                Combinamos creatividad, estrategia y producción audiovisual para desarrollar contenido que comunica, conecta y genera experiencias memorables. Cada proyecto es un universo visual construido a medida.
              </p>

              {/* Footnote */}
              <div className="pt-6 border-t border-gold/20 flex items-center justify-between">
                <div>
                  <span className="font-display font-bold text-sm tracking-wide text-beige-light block">
                    VIRAL ME
                  </span>
                  <span className="font-mono text-[10px] text-gold tracking-widest uppercase">
                    Creative Direction Office
                  </span>
                </div>
                <Button
                  href={AGENCY_CONFIG.whatsapp.getLink()}
                  target="_blank"
                  variant="outline-gold"
                  size="sm"
                  icon={true}
                >
                  Conversemos
                </Button>
              </div>
            </div>

            {/* 3 Pillars Matrix with Modern Cards */}
            <div className="grid grid-cols-1 gap-3.5">
              <div className="p-5 rounded-2xl border border-gold/20 bg-navy-950/60 hover:border-gold/60 transition-all">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-gold font-bold">01</span>
                  <h4 className="font-display font-bold text-sm uppercase text-beige-light">Estrategia Visual</h4>
                </div>
                <p className="text-xs text-beige-light/70 leading-relaxed pl-7">
                  Planificación de narrativas y formatos que responden a metas comerciales reales.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-gold/20 bg-navy-950/60 hover:border-gold/60 transition-all">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-gold font-bold">02</span>
                  <h4 className="font-display font-bold text-sm uppercase text-beige-light">Dirección Creativa</h4>
                </div>
                <p className="text-xs text-beige-light/70 leading-relaxed pl-7">
                  Guionismo, encuadre y ritmo visual cuidados al detalle para elevar el valor percibido de tu marca.
                </p>
              </div>

              <div className="p-5 rounded-2xl border border-gold/20 bg-navy-950/60 hover:border-gold/60 transition-all">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-mono text-xs text-gold font-bold">03</span>
                  <h4 className="font-display font-bold text-sm uppercase text-beige-light">Impacto Orgánico</h4>
                </div>
                <p className="text-xs text-beige-light/70 leading-relaxed pl-7">
                  Piezas diseñadas para emocionar a personas, no solo satisfacer un algoritmo.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Image Production Collage (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
              {/* Primary Visual: Behind the Scenes Video / Master Set in Action */}
              <div className="sm:col-span-7 group relative overflow-hidden rounded-3xl bg-navy-950 border border-gold/30 aspect-[4/5] shadow-2xl">
                <video
                  src="/videos/video-2.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 text-beige-light">
                  <span className="font-mono text-[10px] text-gold tracking-widest uppercase block mb-1">
                    [ SET 01 // DIRECCIÓN DE ARTE ]
                  </span>
                  <p className="font-display text-base font-bold tracking-wide">
                    Composición, estética y control de luz en set.
                  </p>
                </div>
              </div>

              {/* Secondary Column: Two Staggered Imagery Cards */}
              <div className="sm:col-span-5 flex flex-col justify-between space-y-6">
                {/* Official Manifesto Poster Card */}
                <div className="group relative overflow-hidden rounded-3xl bg-navy-950 border border-gold/30 aspect-[4/5] sm:aspect-square lg:aspect-[4/5] shadow-xl">
                  <img
                    src="/images/manifesto-card.jpg"
                    alt="Manifiesto Viral Me: Las marcas necesitan más que presencia"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 ease-out"
                    loading="eager"
                  />
                  <div className="absolute top-3.5 right-3.5 bg-navy-950/90 border border-gold/40 px-3 py-1 rounded-full text-[10px] font-mono text-gold uppercase backdrop-blur-md">
                    Brand Vision
                  </div>
                </div>

                {/* Editorial Accent Quote Card */}
                <div className="p-6 rounded-3xl bg-navy-850 border border-gold/25 flex flex-col justify-center">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold/70">
                    // Criterio de Selección
                  </span>
                  <p className="font-display font-bold text-lg text-beige-light mt-2 leading-snug">
                    "La técnica es el vehículo; la intención creativa es el destino."
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-mono text-gold font-semibold">
                    <span>VIRAL ME</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Horizontal Bar: Production Specs */}
            <div className="p-5 sm:p-6 rounded-2xl bg-navy-950/90 border border-gold/30 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-gold shrink-0" />
                <span className="font-mono text-xs uppercase tracking-wider text-beige-light/90">
                  Flujo end-to-end: De la conceptualización al master final.
                </span>
              </div>
              <span className="font-mono text-[11px] text-gold tracking-widest uppercase">
                Estudio Activo 2024
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
