import React from 'react';
import { ArrowUp, Instagram, MessageCircle, Mail, MapPin } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-950 text-beige-light border-t border-gold/20 pt-16 sm:pt-20 pb-12 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-gold/15">
          {/* Col 1: Logo & Statement (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <a href="#hero" className="inline-block transition-transform duration-300 hover:scale-105">
              <img
                src="/viral-me-transparent.png"
                alt="Viral Me Logo"
                className="h-12 sm:h-14 w-auto object-contain"
              />
            </a>
            <span className="block text-[10px] font-mono tracking-widest uppercase text-gold font-semibold">
              Creative Content Agency
            </span>

            <p className="text-xs sm:text-sm text-beige-light/70 font-sans max-w-sm leading-relaxed">
              Estudio de producción audiovisual y dirección creativa. Diseñamos contenido visual y narrativas contemporáneas que posicionan marcas con elegancia y relevancia cultural.
            </p>

            <div className="flex items-center gap-2 font-mono text-xs text-gold/80 pt-2">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{AGENCY_CONFIG.city}, {AGENCY_CONFIG.country}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-2">
              // Navegación
            </span>
            <ul className="space-y-2 text-xs font-mono uppercase tracking-wider">
              {AGENCY_CONFIG.navigation.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-beige-light/75 hover:text-gold transition-colors inline-block py-0.5"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Social & Contact Config (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-gold block mb-2">
              // Conectar & Social
            </span>

            <div className="space-y-2.5">
              <a
                href={AGENCY_CONFIG.whatsapp.getLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3.5 rounded-2xl bg-navy-900 border border-gold/25 text-xs font-mono text-beige-light hover:border-gold hover:text-gold transition-all"
              >
                <MessageCircle className="w-4 h-4 text-gold shrink-0" />
                <div className="flex flex-col">
                  <span className="text-[10px] text-gold/70 uppercase">WhatsApp Oficial</span>
                  <span>{AGENCY_CONFIG.contact.phoneDisplay}</span>
                </div>
              </a>

              <button
                type="button"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(AGENCY_CONFIG.contact.email);
                  }
                  window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(AGENCY_CONFIG.contact.email)}&su=${encodeURIComponent('Consulta de Proyecto — Viral Me')}`, '_blank', 'noopener,noreferrer');
                }}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-navy-900 border border-gold/25 text-xs font-mono text-beige-light hover:border-gold hover:text-gold transition-all text-left group cursor-pointer"
                title="Hacer clic para enviar correo o copiar"
              >
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-gold shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gold/70 uppercase">Correo Electrónico</span>
                    <span className="lowercase">{AGENCY_CONFIG.contact.email}</span>
                  </div>
                </div>
                <span className="text-[10px] text-gold/60 uppercase tracking-widest border border-gold/20 px-2 py-0.5 rounded-full group-hover:border-gold group-hover:text-gold transition-colors hidden sm:inline">
                  Redactar
                </span>
              </button>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={AGENCY_CONFIG.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-navy-900 border border-gold/25 text-beige-light hover:text-gold hover:border-gold transition-all"
                aria-label="Instagram de Viral Me"
              >
                <Instagram className="w-4 h-4" />
              </a>

              <a
                href={AGENCY_CONFIG.contact.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-navy-900 border border-gold/25 text-xs font-mono text-beige-light hover:text-gold hover:border-gold transition-all"
                aria-label="TikTok de Viral Me"
              >
                TIKTOK
              </a>

              <a
                href={AGENCY_CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-full bg-navy-900 border border-gold/25 text-xs font-mono text-beige-light hover:text-gold hover:border-gold transition-all"
                aria-label="LinkedIn de Viral Me"
              >
                LINKEDIN
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] text-beige-light/50">
          <div>
            © {currentYear} {AGENCY_CONFIG.name}. Todos los derechos reservados.
            <span className="ml-2 text-gold/70">// Hecho con rigor creativo en {AGENCY_CONFIG.country}.</span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gold hover:text-beige-light transition-colors uppercase tracking-wider focus:outline-none"
            aria-label="Volver arriba"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
