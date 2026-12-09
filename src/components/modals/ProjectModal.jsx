import React, { useEffect } from 'react';
import { X, ArrowUpRight, Camera, CheckCircle, Tag, Calendar } from 'lucide-react';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow || '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-navy-950/85 backdrop-blur-xl transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-navy-900 text-beige-light border border-gold/40 shadow-2xl p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-full bg-navy-950 text-beige-light/70 hover:text-gold border border-gold/20 transition-colors focus:outline-none"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-gold uppercase tracking-widest mb-4">
          <span className="border border-gold/40 px-3 py-1 rounded-full bg-navy-950">{project.category}</span>
          <span>// {project.clientPlaceholder}</span>
          <span className="text-beige-light/50">— {project.year}</span>
        </div>

        {/* Project Title */}
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase text-beige-light mb-6">
          {project.title}
        </h2>

        {/* Main Cover Media (Uncropped Video Theater Display) */}
        <div className="relative w-full rounded-2xl overflow-hidden bg-navy-950 border border-gold/30 mb-8 flex items-center justify-center p-2 sm:p-4">
          {project.video ? (
            <div className="relative w-full h-[55vh] sm:h-[62vh] flex items-center justify-center overflow-hidden rounded-xl">
              {/* Blurred Ambient Backdrop */}
              <video
                src={project.video}
                autoPlay
                loop
                muted
                playsInline
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover opacity-25 blur-2xl scale-125 pointer-events-none"
              />
              {/* Foreground Uncropped Video */}
              <video
                src={project.video}
                controls
                autoPlay
                loop
                playsInline
                className="relative z-10 h-full max-h-full aspect-[9/16] object-contain rounded-xl shadow-2xl"
              />
            </div>
          ) : (
            <div className="relative w-full aspect-[16/9] max-h-[55vh] overflow-hidden rounded-xl">
              <img
                src={project.coverImage}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="absolute top-4 left-4 bg-navy-950/90 backdrop-blur-sm px-3 py-1 text-[11px] font-mono text-gold rounded-full border border-gold/30 z-20">
            PRODUCCIÓN VIRAL ME
          </div>
        </div>

        {/* Project Narrative & Specs */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-4 border-t border-gold/20">
          <div className="md:col-span-7 space-y-4">
            <h4 className="font-mono text-xs uppercase tracking-widest text-gold">
              // Concepto & Dirección
            </h4>
            <p className="text-sm sm:text-base text-beige-light/90 leading-relaxed font-sans">
              {project.description}
            </p>
            <p className="text-xs text-beige-light/70 leading-relaxed font-sans">
              * Nota: Este caso forma parte del portfolio demostrativo para ilustrar el estilo de dirección artística, paleta cromática y estándares de producción de la agencia.
            </p>
          </div>

          <div className="md:col-span-5 space-y-4 bg-navy-950/80 p-5 rounded-2xl border border-gold/20">
            <div>
              <span className="font-mono text-[10px] text-gold uppercase tracking-wider block">
                Rol del Estudio:
              </span>
              <span className="font-display font-semibold text-sm text-beige-light block mt-0.5">
                {project.role}
              </span>
            </div>

            <div>
              <span className="font-mono text-[10px] text-gold uppercase tracking-wider block">
                Entregables Clave:
              </span>
              <span className="text-xs text-beige-light/80 block mt-0.5">
                {project.deliverables}
              </span>
            </div>

            <div className="pt-2">
              <Button
                href={AGENCY_CONFIG.whatsapp.getLink()}
                target="_blank"
                variant="primary"
                size="sm"
                className="w-full justify-center"
              >
                Quiero algo similar
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
