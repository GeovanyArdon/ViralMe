import React from 'react';
import SectionHeader from '../common/SectionHeader';
import { processSteps } from '../../data/processData';
import { CheckCircle, ArrowRight } from 'lucide-react';

export default function Process() {
  return (
    <section
      id="process"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-navy-950 text-beige-light bg-grain overflow-hidden border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-16 sm:mb-24">
          <SectionHeader
            number="04"
            badge="Metodología Editorial"
            title="De la idea al impacto."
            subtitle="Un proceso estructurado en cuatro fases diseñado para eliminar la improvisación y asegurar excelencia estética en cada entrega."
            theme="dark"
          />
        </div>

        {/* Timeline Visual Line Container */}
        <div className="relative">
          {/* Desktop Connecting Horizontal Line */}
          <div className="hidden lg:block absolute top-14 left-10 right-10 h-[2px] bg-gradient-to-r from-gold/20 via-gold to-gold/20 z-0" />

          {/* Process Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {processSteps.map((step, idx) => (
              <div
                key={step.step}
                className="group flex flex-col justify-between p-7 rounded-3xl bg-navy-900/90 border border-gold/25 hover:border-gold hover:-translate-y-2 transition-all duration-300 shadow-xl backdrop-blur-md"
              >
                {/* Step Top Bar */}
                <div>
                  <div className="flex items-center justify-between mb-6">
                    {/* Circle Node with Step Number */}
                    <div className="w-12 h-12 rounded-full bg-navy-950 border-2 border-gold text-gold font-mono text-base font-bold flex items-center justify-center shadow-lg group-hover:bg-gold group-hover:text-navy-950 transition-colors">
                      {step.step}
                    </div>
                    <span className="font-mono text-[10px] text-gold uppercase tracking-widest px-3 py-1 rounded-full border border-gold/30 bg-navy-950">
                      Phase 0{idx + 1}
                    </span>
                  </div>

                  {/* Phase Code & Title */}
                  <span className="font-mono text-xs tracking-mega text-gold uppercase font-semibold block mb-1">
                    {step.phase}
                  </span>
                  <h3 className="font-display text-xl font-bold uppercase text-beige-light mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-beige-light/80 leading-relaxed font-sans mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Focus Items List */}
                <div className="pt-4 border-t border-gold/20 space-y-2">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold/70 block">
                    // Acciones Clave:
                  </span>
                  {step.focus.map((item, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-beige-light/75">
                      <span className="w-1.5 h-1.5 bg-gold rounded-full mt-1.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Process Guarantee Note */}
        <div className="mt-16 p-6 rounded-2xl border-l-4 border-gold bg-navy-900/80 border border-gold/20 max-w-2xl backdrop-blur-md">
          <p className="font-mono text-xs text-beige-light/80 uppercase tracking-wider">
            <span className="text-gold font-bold">// Transparencia Operativa:</span> Cada fase cuenta con checkpoints de revisión y aprobación previa antes de avanzar al rodaje o post-producción.
          </p>
        </div>
      </div>
    </section>
  );
}
