import React, { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Film, ArrowUpRight } from 'lucide-react';
import Button from '../common/Button';
import { AGENCY_CONFIG } from '../../data/config';

export default function ShowreelModal({ isOpen, onClose }) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState('/videos/video-3.mp4');
  const videoRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
      setIsPlaying(true);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Restart video when switched
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [selectedVideo]);

  if (!isOpen) return null;

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-navy-950/90 backdrop-blur-2xl transition-all duration-300"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-navy-900 border border-gold/40 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Video Header */}
        <div className="flex flex-wrap items-center justify-between p-4 sm:p-5 border-b border-gold/20 bg-navy-950/80 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <span className="font-display font-bold text-sm sm:text-base text-beige-light uppercase tracking-wider block leading-tight">
                VIRAL ME // OFFICIAL SHOWREEL
              </span>
              <span className="font-mono text-[10px] text-gold uppercase tracking-widest">
                Full HD 1080×1920 Native Master
              </span>
            </div>
          </div>

          {/* Quick Reel Selector Pills */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedVideo('/videos/video-3.mp4')}
              className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors ${
                selectedVideo === '/videos/video-3.mp4'
                  ? 'bg-gold text-navy-950 font-bold'
                  : 'bg-navy-950 text-beige-light/70 hover:text-gold border border-gold/20'
              }`}
            >
              Master Reel (20s)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVideo('/videos/video-2.mp4')}
              className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors ${
                selectedVideo === '/videos/video-2.mp4'
                  ? 'bg-gold text-navy-950 font-bold'
                  : 'bg-navy-950 text-beige-light/70 hover:text-gold border border-gold/20'
              }`}
            >
              BTS Set (31s)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVideo('/videos/video-4.mp4')}
              className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors ${
                selectedVideo === '/videos/video-4.mp4'
                  ? 'bg-gold text-navy-950 font-bold'
                  : 'bg-navy-950 text-beige-light/70 hover:text-gold border border-gold/20'
              }`}
            >
              Producto (35s)
            </button>
            <button
              type="button"
              onClick={() => setSelectedVideo('/videos/video-1.mp4')}
              className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors ${
                selectedVideo === '/videos/video-1.mp4'
                  ? 'bg-gold text-navy-950 font-bold'
                  : 'bg-navy-950 text-beige-light/70 hover:text-gold border border-gold/20'
              }`}
            >
              Social Reel (33s)
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-navy-900 text-beige-light/70 hover:text-gold border border-gold/20 transition-colors ml-2 focus:outline-none"
              aria-label="Cerrar reproductor"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Canvas Container (Centered vertical aspect) */}
        <div className="relative py-4 sm:py-6 bg-navy-950 flex items-center justify-center">
          <div className="relative aspect-[9/16] max-h-[68vh] w-auto overflow-hidden rounded-2xl bg-black border border-gold/30 shadow-2xl group">
            <video
              ref={videoRef}
              src={selectedVideo}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              onClick={togglePlay}
            />

            {/* Central Play/Pause Overlay indicator */}
            <button
              type="button"
              onClick={togglePlay}
              className={`absolute inset-0 flex items-center justify-center bg-black/25 transition-opacity duration-300 ${
                isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'
              }`}
              aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
            >
              <div className="w-16 h-16 rounded-full bg-gold text-navy-950 flex items-center justify-center shadow-gold-glow hover:scale-110 transition-transform">
                {isPlaying ? <Pause className="w-7 h-7 fill-current" /> : <Play className="w-7 h-7 fill-current ml-1" />}
              </div>
            </button>

            {/* Camera Frame Marker */}
            <div className="absolute top-3 left-3 font-mono text-[9px] text-gold bg-black/70 px-2.5 py-1 rounded-full border border-gold/30 pointer-events-none">
              [REC 4K PRORES]
            </div>
          </div>
        </div>

        {/* Bottom Floating Control Bar */}
        <div className="p-4 sm:p-5 bg-navy-950 border-t border-gold/20 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-gold hover:text-navy-950 text-beige-light border border-gold/20 transition-colors"
              aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-gold hover:text-navy-950 text-beige-light border border-gold/20 transition-colors flex items-center gap-2 font-mono text-xs"
              aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-gold" />}
              <span className="text-[11px] uppercase tracking-wider">{isMuted ? 'Activar Sonido' : 'Sonido Activo'}</span>
            </button>
          </div>

          <Button
            href={AGENCY_CONFIG.whatsapp.getLink()}
            target="_blank"
            variant="primary"
            size="sm"
          >
            Quiero una producción así
          </Button>
        </div>
      </div>
    </div>
  );
}
