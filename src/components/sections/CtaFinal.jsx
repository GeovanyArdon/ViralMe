import React, { useState } from 'react';
import { MessageSquare, ArrowUpRight, Sparkles, Send, PhoneCall, Mail, Check, Copy, ExternalLink } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { AGENCY_CONFIG } from '../../data/config';

export default function CtaFinal() {
  const [copied, setCopied] = useState(false);

  const handleEmailClick = (e) => {
    e.preventDefault();
    const email = AGENCY_CONFIG.contact.email;

    // Copy email to clipboard
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    }

    // Open Gmail web compose in a new tab (works universally in any browser)
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Consulta de Proyecto — Viral Me')}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="relative py-28 sm:py-40 px-4 sm:px-8 bg-navy-950 text-beige-light bg-grain overflow-hidden border-t-2 border-gold/40"
    >
      {/* Dramatic ambient gold blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[42rem] h-[42rem] bg-gold/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Decorative Frame Brackets */}
      <div className="absolute top-10 left-10 w-12 h-12 border-t-2 border-l-2 border-gold/40 pointer-events-none hidden sm:block" />
      <div className="absolute bottom-10 right-10 w-12 h-12 border-b-2 border-r-2 border-gold/40 pointer-events-none hidden sm:block" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Top Meta Badge */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Badge variant="gold">Inicia una conversación</Badge>
          <span className="font-mono text-xs text-gold/70 uppercase tracking-widest hidden sm:inline">
            // Respuesta en menos de 24h
          </span>
        </div>

        {/* Big Impact Headline */}
        <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold uppercase leading-[0.98] tracking-tighter text-beige-light mb-8 max-w-4xl mx-auto">
          Tu marca tiene una historia<span className="text-gold">.</span> <br />
          <span className="text-gold italic font-light text-glow-gold">Hagamos que</span> <br />
          todos la vean<span className="text-gold">.</span>
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-beige-light/80 max-w-2xl mx-auto font-sans leading-relaxed mb-12">
          Estamos listos para transformar tus ideas en contenido que destaque. Escríbenos directamente por WhatsApp o envíanos un correo y diseñemos tu próxima campaña.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <Button
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            variant="primary"
            size="lg"
            className="text-sm sm:text-base px-10 py-5 w-full sm:w-auto shadow-gold-glow"
            icon={true}
          >
            Hablemos por WhatsApp
          </Button>

          {/* Universal Email Button with Gmail Compose & Copy */}
          <button
            type="button"
            onClick={handleEmailClick}
            className="inline-flex items-center justify-center gap-3 font-display font-bold text-xs sm:text-sm tracking-wider uppercase px-8 py-4 rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-navy-950 transition-all duration-300 w-full sm:w-auto group shadow-md hover:shadow-gold-glow hover:-translate-y-0.5"
          >
            <Mail className="w-4 h-4 text-gold group-hover:text-navy-950 transition-colors" />
            <span>{copied ? '¡Copiado y Abriendo!' : 'Escribir por Correo'}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100" />
          </button>
        </div>

        {/* Feedback Alert if email copied */}
        {copied && (
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-900 border border-gold/50 text-gold text-xs font-mono animate-bounce">
            <Check className="w-4 h-4" />
            <span>Copiado al portapapeles: {AGENCY_CONFIG.contact.email}</span>
          </div>
        )}

        {/* Contact details pill */}
        <div className="mt-16 pt-8 border-t border-gold/20 flex flex-wrap items-center justify-center gap-6 sm:gap-12 font-mono text-xs text-beige-light/70 uppercase tracking-widest">
          <a
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-gold transition-colors"
          >
            <span className="text-gold">WhatsApp:</span>
            <span>{AGENCY_CONFIG.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleEmailClick}
            className="flex items-center gap-2 hover:text-gold transition-colors cursor-pointer"
            title="Hacer clic para enviar correo o copiar"
          >
            <span className="text-gold">Email:</span>
            <span className="lowercase underline decoration-gold/40 underline-offset-4">{AGENCY_CONFIG.contact.email}</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-gold">Base:</span>
            <span>{AGENCY_CONFIG.city}, {AGENCY_CONFIG.country}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
