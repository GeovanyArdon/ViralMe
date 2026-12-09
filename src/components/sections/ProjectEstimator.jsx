import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import { Check } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config';

export default function ProjectEstimator() {
  const [contentType, setContentType] = useState('Reels & TikToks');
  const [frequency, setFrequency] = useState('Plan Mensual');
  const [goal, setGoal] = useState('Vender más');

  const contentOptions = [
    'Reels & TikToks',
    'Video de Producto & Promos',
    'Videos para mi Marca',
    'Guiones e Ideas'
  ];

  const frequencyOptions = [
    'Plan Mensual',
    'Una sola vez',
    'A la medida'
  ];

  const goalOptions = [
    'Vender más',
    'Crecer en redes',
    'Lanzar un producto',
    'Mejorar mi imagen'
  ];

  const generateWhatsAppUrl = () => {
    const text = `Hola Viral Me! Quiero cotizar un proyecto:

📌 Necesito: ${contentType}
🔄 Frecuencia: ${frequency}
🎯 Mi meta: ${goal}

¿Me pueden compartir más información?`;

    return `https://wa.me/${AGENCY_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section
      id="cotizador"
      className="relative py-24 sm:py-32 px-4 sm:px-8 bg-navy-950 text-beige-light bg-grain overflow-hidden border-t border-gold/20"
    >
      {/* Subtle ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-gold/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-12 text-center max-w-2xl mx-auto">
          <SectionHeader
            number="06"
            badge="Cotizador Rápido"
            title="Arma tu idea en 3 clics."
            subtitle="Elige lo que necesitas y te enviamos una propuesta directa por WhatsApp, sin compromiso."
            theme="dark"
            align="center"
          />
        </div>

        {/* Single Clean Interactive Card */}
        <div className="p-6 sm:p-10 rounded-3xl bg-navy-900/85 border border-gold/25 shadow-2xl backdrop-blur-md space-y-8">
          {/* Question 1 */}
          <div>
            <p className="font-display font-bold text-base sm:text-lg text-beige-light mb-3.5">
              <span className="text-gold font-mono text-sm mr-2">01.</span>
              ¿Qué tipo de contenido necesitas?
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {contentOptions.map((item) => {
                const isSelected = contentType === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setContentType(item)}
                    className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-sans font-medium transition-all duration-200 flex items-center gap-2 border ${
                      isSelected
                        ? 'bg-gold text-navy-950 border-gold font-bold shadow-gold-glow'
                        : 'bg-navy-950/70 text-beige-light/80 border-gold/20 hover:border-gold/50 hover:text-beige-light'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2 */}
          <div className="pt-6 border-t border-gold/15">
            <p className="font-display font-bold text-base sm:text-lg text-beige-light mb-3.5">
              <span className="text-gold font-mono text-sm mr-2">02.</span>
              ¿Con qué frecuencia?
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {frequencyOptions.map((item) => {
                const isSelected = frequency === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setFrequency(item)}
                    className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-sans font-medium transition-all duration-200 flex items-center gap-2 border ${
                      isSelected
                        ? 'bg-gold text-navy-950 border-gold font-bold shadow-gold-glow'
                        : 'bg-navy-950/70 text-beige-light/80 border-gold/20 hover:border-gold/50 hover:text-beige-light'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 3 */}
          <div className="pt-6 border-t border-gold/15">
            <p className="font-display font-bold text-base sm:text-lg text-beige-light mb-3.5">
              <span className="text-gold font-mono text-sm mr-2">03.</span>
              ¿Cuál es tu meta principal?
            </p>
            <div className="flex flex-wrap gap-2.5 sm:gap-3">
              {goalOptions.map((item) => {
                const isSelected = goal === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setGoal(item)}
                    className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-sans font-medium transition-all duration-200 flex items-center gap-2 border ${
                      isSelected
                        ? 'bg-gold text-navy-950 border-gold font-bold shadow-gold-glow'
                        : 'bg-navy-950/70 text-beige-light/80 border-gold/20 hover:border-gold/50 hover:text-beige-light'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Summary + CTA Bar */}
          <div className="pt-7 border-t border-gold/25 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-gold block mb-1">
                Tu selección
              </span>
              <p className="text-sm text-beige-light/90 font-sans">
                <strong className="text-beige-light">{contentType}</strong> · {frequency} · {goal}
              </p>
            </div>

            <Button
              href={generateWhatsAppUrl()}
              target="_blank"
              variant="primary"
              size="lg"
              icon={true}
              className="w-full sm:w-auto justify-center shrink-0"
            >
              Cotizar por WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
