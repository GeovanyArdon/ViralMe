import React from 'react';
import { MessageCircle } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config';

export default function FloatingWhatsApp() {
  return (
    <aside aria-label="Contacto directo por WhatsApp" className="fixed bottom-6 right-6 z-50">
      <a
        href={AGENCY_CONFIG.whatsapp.getLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 bg-navy-900/90 hover:bg-navy border border-gold/40 hover:border-gold px-4 py-3 rounded-full shadow-2xl shadow-navy-950/80 backdrop-blur-md transition-all duration-300 hover:scale-105"
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-gold flex items-center justify-center text-navy-950 shadow-md">
            <MessageCircle className="w-5 h-5 fill-current" />
          </div>
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-navy animate-pulse" />
        </div>
        <div className="hidden sm:flex flex-col text-left pr-2">
          <span className="text-[10px] font-mono uppercase tracking-widest text-gold font-semibold">
            ¿Hablamos hoy?
          </span>
          <span className="text-xs font-display font-bold text-beige-light">
            WhatsApp Oficial
          </span>
        </div>
      </a>
    </aside>
  );
}
