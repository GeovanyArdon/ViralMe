import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { AGENCY_CONFIG } from '../../data/config';
import Button from '../common/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['hero', 'about', 'services', 'projects', 'process', 'cotizador', 'differentiator', 'faq', 'contact'];
      const scrollPos = window.scrollY + 250;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none">
        <div
          className={`max-w-6xl mx-auto rounded-full pointer-events-auto transition-all duration-500 flex items-center justify-between px-5 sm:px-7 py-3 border shadow-2xl ${
            isScrolled
              ? 'bg-navy-950/85 backdrop-blur-2xl border-gold/30 shadow-navy-950/90 py-2.5'
              : 'bg-navy-900/75 backdrop-blur-xl border-gold/20 shadow-navy-950/50'
          }`}
        >
          {/* Official Brand Logo */}
          <a
            href="#hero"
            className="group flex items-center transition-transform duration-300 hover:scale-105"
            aria-label="Viral Me Home"
          >
            <img
              src="/viral-me-transparent.png"
              alt="Viral Me"
              className="h-8 sm:h-10 w-auto object-contain drop-shadow-[0_2px_12px_rgba(198,167,94,0.2)]"
            />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 bg-navy-950/40 px-3 py-1.5 rounded-full border border-gold/15">
            {AGENCY_CONFIG.navigation.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-xs uppercase tracking-wider font-mono font-medium px-3.5 py-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-gold text-navy-950 font-bold shadow-md shadow-gold/20'
                      : 'text-beige-light/70 hover:text-beige-light hover:bg-navy-800/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              href={AGENCY_CONFIG.whatsapp.getLink()}
              target="_blank"
              variant="primary"
              size="sm"
            >
              Hablemos
            </Button>
          </div>

          {/* Mobile Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-beige-light hover:text-gold transition-colors focus:outline-none"
            aria-label="Abrir menú de navegación"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-gold" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Floating Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-navy-950/95 backdrop-blur-2xl text-beige-light transition-all duration-500 md:hidden flex flex-col justify-between px-6 pt-24 pb-10 ${
          mobileMenuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-6'
        }`}
      >
        <div className="flex flex-col space-y-5">
          <div className="pb-3 border-b border-gold/15">
            <img
              src="/viral-me-transparent.png"
              alt="Viral Me"
              className="h-10 w-auto object-contain"
            />
          </div>

          <nav className="flex flex-col space-y-2.5">
            <span className="text-[11px] font-mono tracking-widest text-gold uppercase mb-1">
              // Explorar Estudio
            </span>
            {AGENCY_CONFIG.navigation.map((item, idx) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between py-3 px-4 rounded-xl border border-gold/15 bg-navy-900/50 text-xl font-display font-bold uppercase tracking-tight hover:border-gold hover:text-gold transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-gold">0{idx + 1}</span>
              </a>
            ))}
          </nav>
        </div>

        <div className="space-y-4 pt-6 border-t border-gold/20">
          <div className="flex flex-col text-xs font-mono text-beige-light/70">
            <span className="text-gold uppercase tracking-widest text-[10px]">Base & Contacto</span>
            <span>{AGENCY_CONFIG.city}, {AGENCY_CONFIG.country}</span>
            <span>{AGENCY_CONFIG.contact.email}</span>
          </div>

          <Button
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            variant="primary"
            size="lg"
            className="w-full justify-center"
            onClick={() => setMobileMenuOpen(false)}
          >
            Hablemos de tu proyecto
          </Button>
        </div>
      </div>
    </>
  );
}
