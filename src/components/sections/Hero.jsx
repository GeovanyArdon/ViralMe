import React, { useState } from 'react';
import { ArrowDown, Play, Sparkles, Film, Disc, Volume2, Flame } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ShowreelModal from '../modals/ShowreelModal';
import { AGENCY_CONFIG } from '../../data/config';

export default function Hero() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-8 bg-navy-950 text-beige-light bg-grain overflow-hidden"
    >
      {/* Radiant atmospheric gold & navy lighting orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[35rem] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-navy/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center my-auto relative z-10">
        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Huge Headline & Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <span className="font-mono text-xs text-gold/90 uppercase tracking-[0.2em] mb-5 block">
              // San Salvador, El Salvador
            </span>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase leading-[0.96] tracking-tighter text-beige-light">
              No creamos <br />
              <span className="text-beige-light/80">solo contenido<span className="text-gold">.</span></span> <br />
              <span className="font-light italic text-gold/90">Creamos</span>{' '}
              <span className="relative inline-block">
                <span className="relative z-10 text-gold text-glow-gold font-black">
                  Impacto<span className="text-beige-light">.</span>
                </span>
                <span className="absolute bottom-2 left-0 right-0 h-4 bg-gold/15 -z-0 rounded-sm" />
              </span>
            </h1>

            {/* Secondary Text */}
            <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-beige-light/80 max-w-xl font-normal leading-relaxed">
              Transformamos ideas en contenido audiovisual que conecta marcas con personas. 
              Estrategia, estética contemporánea y producción de video de alto impacto.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-5">
              <Button
                href={AGENCY_CONFIG.whatsapp.getLink()}
                target="_blank"
                variant="primary"
                size="lg"
                icon={true}
              >
                Hablemos de tu marca
              </Button>

              <Button
                href="#services"
                variant="secondary"
                size="lg"
                icon={true}
              >
                Conoce lo que hacemos
              </Button>
            </div>
          </div>

          {/* Right Column: High-Fashion Video Showreel Card (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Backing Gold Glow Ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-gold/30 via-gold/10 to-transparent blur-xl pointer-events-none" />

              {/* Main Media Showcase Container */}
              <div className="relative rounded-3xl overflow-hidden bg-navy-900 border border-gold/40 shadow-gold-card">
                <div className="relative aspect-[4/5] overflow-hidden group">
                  {/* Real Master Video 3 (IMG_2446) Auto-Looping */}
                  <video
                    src="/videos/video-3.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />

                  {/* Cinema Gradient & Overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40 pointer-events-none" />

                  {/* Top HUD Specs */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-mono">
                    <div className="flex items-center gap-2 bg-navy-950/80 px-3 py-1.5 rounded-full border border-gold/30 backdrop-blur-md">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-gold tracking-widest text-[10px]">REEL EN VIVO</span>
                    </div>
                    <div className="bg-navy-950/80 px-3 py-1 rounded-full text-beige-light/80 text-[10px] border border-gold/20">
                      9:16 VERTICAL
                    </div>
                  </div>

                  {/* Center Play Showreel Interactive Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button
                      type="button"
                      onClick={() => setShowreelOpen(true)}
                      className="group/btn relative w-20 h-20 rounded-full bg-gold/90 hover:bg-gold flex items-center justify-center text-navy-950 shadow-gold-glow hover:scale-110 transition-all duration-300 focus:outline-none cursor-pointer"
                      aria-label="Reproducir showreel en pantalla completa"
                    >
                      <Play className="w-7 h-7 fill-current ml-1" />
                      <div className="absolute -inset-2 rounded-full border border-gold/40 animate-ping opacity-30" />
                    </button>
                  </div>

                  {/* Bottom Audio Visualizer & Studio Tag */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-navy-950/85 border border-gold/30 backdrop-blur-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-gold" />
                        <span className="font-display font-bold text-xs uppercase tracking-wider text-beige-light">
                          VIRAL ME SHOWREEL
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-gold uppercase tracking-widest">
                        High-Retention
                      </span>
                    </div>

                    {/* Animated Audio Equalizer Bars */}
                    <div className="flex items-center gap-1 h-3 pt-1">
                      {[40, 75, 55, 90, 65, 30, 85, 45, 95, 60, 80, 50, 70, 40, 85].map((h, i) => (
                        <span
                          key={i}
                          className="w-1 bg-gold/70 rounded-full animate-pulse"
                          style={{
                            height: `${h}%`,
                            animationDelay: `${i * 120}ms`,
                            animationDuration: '1.2s'
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 1: Top Right */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-navy-900/90 border border-gold/40 text-beige-light px-4 py-2.5 rounded-2xl shadow-xl backdrop-blur-md hidden sm:flex items-center gap-2 animate-float">
                <Sparkles className="w-4 h-4 text-gold" />
                <span className="text-xs font-mono uppercase tracking-wider text-gold font-bold">
                  Contenido Estratégico
                </span>
              </div>

              {/* Floating Badge 2: Bottom Left */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 bg-navy-900/90 border border-gold/40 text-beige-light px-4 py-3 rounded-2xl shadow-xl backdrop-blur-md max-w-[210px] hidden sm:block">
                <span className="text-[10px] font-mono text-gold uppercase tracking-widest block mb-0.5">
                  ✦ Organic Impact
                </span>
                <p className="text-xs font-sans text-beige-light/90 leading-tight">
                  Diseñado para detener el scroll en 1.5 segundos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Scroll Indicator */}
      <div className="mt-12 sm:mt-16 pt-4 flex flex-col items-center justify-center relative z-10">
        <a
          href="#about"
          className="group flex flex-col items-center gap-2 text-beige-light/50 hover:text-gold transition-colors font-mono text-[11px] tracking-widest uppercase"
          aria-label="Desplazar a sección nosotros"
        >
          <span>Explorar Estudio</span>
          <div className="w-5 h-8 border border-gold/30 rounded-full flex justify-center pt-1.5 group-hover:border-gold transition-colors">
            <span className="w-1 h-2 bg-gold rounded-full animate-bounce" />
          </div>
        </a>
      </div>

      {/* Cinematic Fullscreen Showreel Modal */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />
    </section>
  );
}
