import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import { Plus, Minus, HelpCircle, MessageCircle } from 'lucide-react';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      question: "¿Cómo coordinan las entregas de los videos?",
      answer: "Los tiempos de entrega se definen a la medida según la cantidad de videos, el tipo de contenido y las necesidades de tu campaña. Antes de iniciar siempre acordamos un calendario claro contigo."
    },
    {
      question: "¿Dónde se realizan las grabaciones?",
      answer: "Nos adaptamos a lo que tu marca necesite: grabamos directamente en tu local, oficina, locaciones en San Salvador o espacios seleccionados que vayan con la identidad de tu negocio."
    },
    {
      question: "¿El contenido se entrega optimizado para pauta publicitaria (Ads)?",
      answer: "Absolutamente. Diseñamos cada video pensando en retención y conversión. Entregamos los archivos en formato vertical nativo (9:16 para Reels y TikTok), con ganchos iniciales atractivos, subtítulos claros y buen audio."
    },
    {
      question: "¿Cómo funciona el esquema de pagos y reservas?",
      answer: "Las condiciones de pago y reserva se acuerdan de forma flexible según el plan o tipo de proyecto que elijas (puntual o mensual). Al enviarte tu propuesta detallamos todos los pasos y métodos disponibles."
    },
    {
      question: "¿Trabajan por proyectos puntuales o mediante planes mensuales?",
      answer: "Ambas modalidades están disponibles. Marcas con campañas estacionales o lanzamientos prefieren proyectos puntuales (One-off), mientras que marcas que buscan crecimiento orgánico continuo eligen nuestros paquetes mensuales de producción recurrente."
    },
    {
      question: "¿Cómo comenzamos a trabajar juntos?",
      answer: "El primer paso es escribirnos por WhatsApp al +503 7601-3969 o vía correo a viralmesv@gmail.com. Coordinamos una breve sesión de descubrimiento de 15 minutos para entender tus objetivos y presentarte una propuesta estética y económica a medida."
    }
  ];

  return (
    <section
      id="faq"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-navy-900 text-beige-light bg-grain overflow-hidden border-t border-gold/20"
    >
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="mb-14 sm:mb-20">
          <SectionHeader
            number="07"
            badge="Preguntas Frecuentes"
            title="Dudas comunes antes de iniciar."
            subtitle="Transparencia total sobre nuestros tiempos, estándares de producción y metodología de trabajo."
            theme="dark"
          />
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl sm:rounded-3xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-navy-950 border-gold shadow-gold-card'
                    : 'bg-navy-950/60 border-gold/15 hover:border-gold/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className={`font-display text-base sm:text-lg md:text-xl font-bold uppercase transition-colors ${
                    isOpen ? 'text-gold' : 'text-beige-light hover:text-gold'
                  }`}>
                    {faq.question}
                  </span>

                  <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-gold text-navy-950' : 'bg-navy-900 text-gold border border-gold/30'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-1 border-t border-gold/15">
                    <p className="text-sm sm:text-base text-beige-light/80 leading-relaxed font-sans">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Additional Help Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-navy-950 border border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
              <MessageCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-base text-beige-light uppercase">
                ¿Tienes una consulta específica sobre tu marca?
              </h4>
              <p className="text-xs text-beige-light/70 font-sans mt-0.5">
                Escríbenos directamente al WhatsApp +503 7601-3969 y resolvemos cualquier inquietud.
              </p>
            </div>
          </div>

          <Button
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            variant="outline-gold"
            size="sm"
            className="shrink-0"
          >
            Preguntar por WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
