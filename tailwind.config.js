/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0A0E17',
          900: '#0F1626',
          850: '#151E32',
          800: '#1A243C',
          DEFAULT: '#1F2A44',
          surface: '#24314F',
          light: '#2E3D61',
        },
        beige: {
          light: '#FAF7F0',
          surface: '#F4ECE0',
          DEFAULT: '#E8DCC8',
          dark: '#D5C4A9',
          deep: '#C2AD8D',
        },
        gold: {
          light: '#E6D399',
          DEFAULT: '#C6A75E',
          dark: '#A68843',
          glow: 'rgba(198, 167, 94, 0.35)',
        }
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 35px -5px rgba(198, 167, 94, 0.3)',
        'gold-card': '0 20px 40px -15px rgba(10, 14, 23, 0.7), 0 0 20px -5px rgba(198, 167, 94, 0.15)',
        'luxury': '0 25px 50px -12px rgba(10, 14, 23, 0.5)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.4, transform: 'scale(1)' },
          '50%': { opacity: 0.8, transform: 'scale(1.05)' },
        }
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}
