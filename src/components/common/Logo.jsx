import React from 'react';

export default function Logo({ size = 'md', className = '' }) {
  const sizeMap = {
    sm: 'h-7 sm:h-8',
    md: 'h-9 sm:h-11',
    lg: 'h-12 sm:h-14',
    xl: 'h-16 sm:h-20',
  };

  const h = sizeMap[size] || sizeMap.md;

  return (
    <div className={`inline-flex items-center group ${className}`}>
      <img
        src="/viral-me-transparent.png"
        alt="Viral Me"
        className={`${h} w-auto object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-[0_2px_12px_rgba(198,167,94,0.18)]`}
      />
    </div>
  );
}
