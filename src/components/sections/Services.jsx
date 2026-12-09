import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import { servicesData } from '../../data/servicesData';
import { ArrowUpRight, CheckCircle2, Sparkles, Film, Camera, Video, Compass, Smartphone } from 'lucide-react';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function Services() {
  const [activeServiceId, setActiveServiceId] = useState(servicesData[0].id);

  const getServiceIcon = (id) => {
    switch (id) {
      case '01': return <Camera className="w-5 h-5 text-gold" />;
      case '02': return <Film className="w-5 h-5 text-gold" />;
      case '03': return <Smartphone className="w-5 h-5 text-gold" />;
      case '04': return <Video className="w-5 h-5 text-gold" />;
      case '05': return <Compass className="w-5 h-5 text-gold" />;
      default: return <Sparkles className="w-5 h-5 text-gold" />;
    }
  };

  const activeService = servicesData.find((s) => s.id === activeServiceId) || servicesData[0];

  return (
    <section
      id="services"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-navy-950 text-beige-light bg-grain overflow-hidden border-t border-gold/20"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -right-20 w-[30rem] h-[30rem] bg-gold/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 sm:mb-20">
          <SectionHeader
            number="02"
            badge="Capacidades & Disciplinas"
            title="Todo lo que tu marca necesita para destacar."
            subtitle="Una suite integral de servicios creativos donde la narrativa, la técnica y la estrategia convergen para generar resultados de alto impacto."
            theme="dark"
          />
        </div>

        {/* Dynamic Editorial Layout: Asymmetric Interactive Display */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Interactive Service Navigation Chips (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-gold/80 block mb-1">
              // Selecciona una disciplina
            </span>

            <div className="space-y-3">
              {servicesData.map((service) => {
                const isActive = service.id === activeServiceId;
                return (
                  <button
                    key={service.id}
                    onClick={() => setActiveServiceId(service.id)}
                    className={`w-full text-left p-5 rounded-2xl transition-all duration-300 border flex items-center justify-between group ${
                      isActive
                        ? 'bg-navy-850 border-gold shadow-gold-card translate-x-1 sm:translate-x-2'
                        : 'bg-navy-900/60 border-gold/15 hover:border-gold/50 hover:bg-navy-900'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className={`font-mono text-xs font-bold px-2.5 py-1 rounded-full ${
                        isActive ? 'bg-gold text-navy-950' : 'bg-navy-800 text-gold/70'
                      }`}>
                        {service.number}
                      </span>
                      <div>
                        <h3 className={`font-display text-base sm:text-lg font-bold uppercase tracking-wide transition-colors ${
                          isActive ? 'text-beige-light' : 'text-beige-light/70 group-hover:text-beige-light'
                        }`}>
                          {service.title}
                        </h3>
                        <span className="font-mono text-[10px] text-gold/70 uppercase tracking-wider block mt-0.5">
                          {service.category}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {getServiceIcon(service.id)}
                      <ArrowUpRight className={`w-4 h-4 transition-transform duration-300 ${
                        isActive ? 'text-gold rotate-45' : 'text-beige-light/30 group-hover:text-gold group-hover:translate-x-0.5'
                      }`} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Custom package banner */}
            <div className="p-6 rounded-3xl bg-navy-900/90 border border-gold/25 mt-6 backdrop-blur-md">
              <div className="flex items-center gap-2 text-gold text-xs font-mono uppercase tracking-widest mb-2">
                <Sparkles className="w-4 h-4" />
                <span>¿Proyecto a la medida?</span>
              </div>
              <p className="text-xs text-beige-light/75 mb-4 leading-relaxed font-sans">
                Diseñamos paquetes personalizados según los objetivos y fases de tu marca.
              </p>
              <Button
                href={AGENCY_CONFIG.whatsapp.getLink()}
                target="_blank"
                variant="primary"
                size="sm"
                className="w-full justify-center"
              >
                Cotizar paquete personalizado
              </Button>
            </div>
          </div>

          {/* Right Column: Featured Active Service Card (7 cols) */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-navy-900 border border-gold/30 p-6 sm:p-10 relative overflow-hidden shadow-2xl flex flex-col justify-between">
              {/* Backing Top Bar with Number & Category */}
              <div className="flex items-center justify-between border-b border-gold/20 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-2xl font-black text-gold">
                    {activeService.number}
                  </span>
                  <span className="h-4 w-[1px] bg-gold/40" />
                  <span className="font-mono text-xs text-beige-light/70 uppercase tracking-widest">
                    {activeService.category}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-gold uppercase tracking-widest border border-gold/40 px-3 py-1 rounded-full bg-navy-950">
                    Ready for Production
                  </span>
                </div>
              </div>

              {/* Service Content Split: Left Native 9:16 Reel (Zero black bars) + Right Narrative Specs */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left: Native 9:16 Vertical Reel Frame (Exact 9:16 fit, zero black bars, edge-to-edge) */}
                <div className="md:col-span-5 flex justify-center">
                  <div className="relative w-full max-w-[280px] sm:max-w-[300px] aspect-[9/16] rounded-2xl overflow-hidden bg-navy-950 border border-gold/40 shadow-2xl group">
                    {activeService.video ? (
                      <video
                        key={activeService.video}
                        src={activeService.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    ) : (
                      <img
                        key={activeService.image}
                        src={activeService.image}
                        alt={activeService.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="absolute top-3 left-3 bg-navy-950/90 backdrop-blur-md border border-gold/30 px-3 py-1 rounded-full font-mono text-[10px] text-gold uppercase tracking-widest">
                      VIRAL ME // SPEC {activeService.number}
                    </div>
                  </div>
                </div>

                {/* Right: Title & Detailed Narrative & Deliverables */}
                <div className="md:col-span-7 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-beige-light mb-3">
                      {activeService.title}
                    </h3>
                    <p className="text-sm sm:text-base text-beige-light/85 leading-relaxed font-sans mb-6">
                      {activeService.description}
                    </p>

                    {/* Deliverables Checklist Matrix */}
                    <div className="pt-5 border-t border-gold/20">
                      <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-3">
                        // Entregables & Alcance
                      </span>
                      <div className="space-y-2.5">
                        {activeService.deliverables.map((item, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-beige-light/80 font-sans">
                            <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="mt-8 pt-6 border-t border-gold/20 flex flex-wrap items-center justify-end gap-4">
                <Button
                  href={AGENCY_CONFIG.whatsapp.getLink()}
                  target="_blank"
                  variant="outline-gold"
                  size="sm"
                >
                  Consultar disponibilidad
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
