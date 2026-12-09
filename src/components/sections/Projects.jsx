import React, { useState } from 'react';
import SectionHeader from '../common/SectionHeader';
import { categories, projectsData } from '../../data/projectsData';
import { ArrowUpRight, Eye, Info } from 'lucide-react';
import ProjectModal from '../modals/ProjectModal';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [activeProject, setActiveProject] = useState(null);

  const filteredProjects = selectedCategory === 'Todos'
    ? projectsData
    : projectsData.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <section
      id="projects"
      className="relative py-28 sm:py-36 px-4 sm:px-8 bg-navy-900 text-beige-light bg-grain overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
          <SectionHeader
            number="03"
            badge="Selected Works"
            title="Ideas que cobran vida."
            subtitle="Una selección de videos y proyectos creativos pensados para conectar con tu audiencia y hacer destacar tu marca."
            theme="dark"
          />

          {/* Project Demo Disclaimer Badge */}
          <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-navy-950/80 border border-gold/25 text-xs font-mono text-beige-light/70 max-w-sm backdrop-blur-md">
            <Info className="w-4 h-4 text-gold shrink-0" />
            <span>
              Portfolio demostrativo para ilustrar dirección artística. Reemplazable fácilmente por proyectos reales.
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 ${
                  isSelected
                    ? 'bg-gold text-navy-950 font-bold shadow-gold-glow scale-105'
                    : 'bg-navy-950/80 text-beige-light/70 hover:text-beige-light hover:bg-navy-800 border border-gold/15'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Modern Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`${project.span} group relative cursor-pointer`}
              onClick={() => setActiveProject(project)}
            >
              {/* Image Frame */}
              <div
                className={`relative w-full ${project.aspectRatio} rounded-3xl overflow-hidden bg-navy-950 border border-gold/25 shadow-xl transition-all duration-500 group-hover:shadow-gold-card group-hover:border-gold group-hover:-translate-y-2 group-hover:scale-[1.01]`}
              >
                {project.video ? (
                  <div className="w-full h-full relative flex items-center justify-center overflow-hidden bg-navy-950">
                    {/* Ambient Blurred Video Background */}
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full object-cover opacity-25 blur-xl scale-125 pointer-events-none"
                    />
                    {/* Native Uncropped Video */}
                    <video
                      src={project.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="relative z-10 w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                ) : (
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                    loading="lazy"
                  />
                )}

                {/* Corner Golden Tag */}
                <div className="absolute top-4 left-4 z-20 font-mono text-[10px] uppercase tracking-widest bg-navy-950/85 text-gold px-3 py-1 rounded-full border border-gold/30 backdrop-blur-md">
                  {project.tag}
                </div>

                <div className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-navy-950/85 border border-gold/40 text-beige-light flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                  <ArrowUpRight className="w-4 h-4 text-gold" />
                </div>

                {/* Hover Reveal Card Overlay */}
                <div className="absolute inset-0 z-20 bg-gradient-to-t from-navy-950/95 via-navy-950/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 p-7 flex flex-col justify-end text-beige-light">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-gold mb-1">
                    {project.category} // {project.clientPlaceholder}
                  </span>
                  <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-beige-light mb-2">
                    {project.title}
                  </h4>
                  <p className="text-xs text-beige-light/80 font-sans line-clamp-2 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs font-mono text-gold uppercase tracking-wider">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Explorar detalles del proyecto</span>
                  </div>
                </div>
              </div>

              {/* Bottom Caption */}
              <div className="mt-4 flex items-baseline justify-between px-2">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-beige-light group-hover:text-gold transition-colors">
                    {project.title}
                  </h3>
                  <span className="font-mono text-xs text-beige-light/60 uppercase tracking-widest">
                    {project.category}
                  </span>
                </div>
                <span className="font-mono text-xs text-gold font-bold bg-navy-950 px-2.5 py-0.5 rounded-full border border-gold/20">
                  {project.year}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 sm:mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-navy-950 via-navy-850 to-navy-950 text-beige-light border border-gold/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <span className="font-mono text-xs text-gold uppercase tracking-widest">
              // Próxima Producción
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase">
              ¿Quieres ver cómo cobraría vida el contenido de tu marca?
            </h3>
            <p className="text-xs sm:text-sm text-beige-light/75 font-sans">
              Desarrollamos una propuesta visual personalizada alineada a tus metas comerciales.
            </p>
          </div>

          <Button
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            variant="primary"
            size="md"
            className="shrink-0"
          >
            Hablemos de tu idea
          </Button>
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </section>
  );
}
