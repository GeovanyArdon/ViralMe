import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline-gold' | 'outline-navy' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon = true,
  href,
  onClick,
  className = '',
  target,
  rel,
  ...props
}) {
  const baseStyles = "inline-flex items-center justify-center font-display font-bold tracking-wider uppercase transition-all duration-300 relative group overflow-hidden select-none rounded-full";

  const sizeStyles = {
    sm: "text-xs px-5 py-2.5 gap-2",
    md: "text-xs md:text-sm px-7 py-3.5 gap-2.5",
    lg: "text-sm md:text-base px-9 py-4 gap-3",
  };

  const variantStyles = {
    primary: "bg-gold text-navy-950 hover:bg-gold-light active:bg-gold-dark shadow-gold-glow hover:shadow-lg hover:-translate-y-0.5",
    secondary: "bg-navy-900/80 text-beige-light hover:bg-navy-800 border border-gold/40 hover:border-gold hover:-translate-y-0.5 backdrop-blur-sm",
    'outline-gold': "bg-transparent text-gold border border-gold/50 hover:bg-gold hover:text-navy-950 hover:-translate-y-0.5",
    'outline-navy': "bg-transparent text-navy border border-navy/30 hover:bg-navy hover:text-beige-light hover:-translate-y-0.5",
    ghost: "bg-transparent text-gold hover:text-gold-light underline-offset-8 hover:underline p-0 rounded-none",
  };

  const content = (
    <>
      <span className="relative z-10">{children}</span>
      {icon && (
        <span className="w-6 h-6 rounded-full bg-navy-950/10 group-hover:bg-navy-950/20 flex items-center justify-center transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : rel}
        onClick={onClick}
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {content}
    </button>
  );
}
