import React from 'react';
import Badge from './Badge';

export default function SectionHeader({
  badge,
  number,
  title,
  subtitle,
  align = 'left', // 'left' | 'center'
  theme = 'dark', // 'dark' | 'light'
  className = '',
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`max-w-4xl ${align === 'center' ? 'mx-auto text-center' : ''} ${className}`}
    >
      {/* Top Meta Line with Pill Badge */}
      <div className={`flex items-center gap-3 mb-4 ${align === 'center' ? 'justify-center' : ''}`}>
        {number && (
          <span className="font-mono text-xs tracking-widest text-gold font-bold bg-navy-900/60 border border-gold/30 px-2.5 py-1 rounded-full">
            {number}
          </span>
        )}
        {badge && (
          <Badge variant={isDark ? 'gold' : 'navy'}>
            {badge}
          </Badge>
        )}
      </div>

      {/* Main Editorial Title */}
      <h2
        className={`font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.05] tracking-tight ${
          isDark ? 'text-beige-light' : 'text-navy'
        }`}
      >
        {title}
      </h2>

      {/* Subtitle */}
      {subtitle && (
        <p
          className={`mt-5 text-base sm:text-lg md:text-xl font-normal leading-relaxed max-w-2xl ${
            align === 'center' ? 'mx-auto' : ''
          } ${isDark ? 'text-beige-light/75' : 'text-navy/80'}`}
        >
          {subtitle}
        </p>
      )}

      {/* Modern Gradient Accent Line */}
      <div
        className={`w-20 h-1 bg-gradient-to-r from-gold to-gold/20 rounded-full mt-6 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}
