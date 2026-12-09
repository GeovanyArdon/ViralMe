import React from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Marquee from './components/sections/Marquee';
import About from './components/sections/About';
import IndustriesTicker from './components/sections/IndustriesTicker';
import Services from './components/sections/Services';
import Projects from './components/sections/Projects';
import Process from './components/sections/Process';
import ProjectEstimator from './components/sections/ProjectEstimator';
import Differentiator from './components/sections/Differentiator';
import Faq from './components/sections/Faq';
import CtaFinal from './components/sections/CtaFinal';
import Footer from './components/layout/Footer';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import ScrollProgress from './components/common/ScrollProgress';
import CursorSpotlight from './components/common/CursorSpotlight';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-950 text-beige-light flex flex-col font-sans selection:bg-gold selection:text-navy-950 relative">
      {/* Golden Scroll Progress Bar */}
      <ScrollProgress />

      {/* Ambient Spotlight Cursor Glow */}
      <CursorSpotlight />

      {/* Floating Navbar */}
      <Navbar />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 01. Hero with Interactive Cinema Reel */}
        <Hero />

        {/* Dynamic Continuous Marquee Ticker */}
        <Marquee />

        {/* 02. About / Manifesto */}
        <About />

        {/* Industries / Sectors Ticker */}
        <IndustriesTicker />

        {/* 03. Services Suite */}
        <Services />

        {/* 04. Selected Works & Portfolio */}
        <Projects />

        {/* 05. Creative Process Methodology */}
        <Process />

        {/* 06. Interactive Project Estimator / WhatsApp Lead Gen */}
        <ProjectEstimator />

        {/* 07. Intentional Content Differentiators */}
        <Differentiator />

        {/* 08. Strategic FAQ Accordion */}
        <Faq />

        {/* 09. High Impact CTA Final */}
        <CtaFinal />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Live WhatsApp Pill */}
      <FloatingWhatsApp />
    </div>
  );
}
