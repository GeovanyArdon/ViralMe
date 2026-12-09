import React from 'react';

export default function Badge({ children, variant = 'gold', className = '' }) {
  const variants = {
    gold: "border-gold/30 text-gold bg-gold/10",
    navy: "border-navy/30 text-navy bg-navy/10",
    beige: "border-gold/30 text-beige-light bg-navy-900/60",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-widest border rounded-full backdrop-blur-md ${variants[variant] || variants.gold} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
      <span>{children}</span>
    </span>
  );
}
