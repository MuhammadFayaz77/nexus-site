/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-syne)', 'serif'],
        body: ['var(--font-dm-sans)', 'sans-serif'],
        mono: ['var(--font-jetbrains)', 'monospace'],
      },
      colors: {
        brand: {
          50:  '#f0f4ff',
          100: '#e0e9ff',
          200: '#c7d6fe',
          300: '#a5b8fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          950: '#1e1b4b',
        },
        accent: {
          cyan:   '#06b6d4',
          violet: '#8b5cf6',
          rose:   '#f43f5e',
          amber:  '#f59e0b',
          emerald:'#10b981',
        },
        surface: {
          light: '#f8fafc',
          dark:  '#0a0a0f',
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-mesh':
          'radial-gradient(at 40% 20%, hsla(228,100%,74%,0.3) 0, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,56%,0.2) 0, transparent 50%), radial-gradient(at 0% 50%, hsla(355,100%,93%,0.1) 0, transparent 50%)',
        'gradient-mesh-dark':
          'radial-gradient(at 40% 20%, hsla(228,100%,40%,0.25) 0, transparent 50%), radial-gradient(at 80% 0%, hsla(189,100%,30%,0.2) 0, transparent 50%), radial-gradient(at 0% 50%, hsla(280,100%,30%,0.15) 0, transparent 50%)',
      },
      animation: {
        'float':       'float 6s ease-in-out infinite',
        'float-slow':  'float 9s ease-in-out infinite',
        'glow':        'glow 3s ease-in-out infinite alternate',
        'shimmer':     'shimmer 2.5s linear infinite',
        'fade-in':     'fadeIn 0.6s ease forwards',
        'slide-up':    'slideUp 0.5s ease forwards',
        'spin-slow':   'spin 8s linear infinite',
        'marquee':     'marquee 30s linear infinite',
        'marquee2':    'marquee2 30s linear infinite',
      },
      keyframes: {
        float:    { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-20px)' } },
        glow:     { from: { boxShadow: '0 0 20px rgba(99,102,241,0.3)' }, to: { boxShadow: '0 0 60px rgba(99,102,241,0.8)' } },
        shimmer:  { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
        fadeIn:   { from: { opacity: '0' }, to: { opacity: '1' } },
        slideUp:  { from: { opacity: '0', transform: 'translateY(30px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        marquee:  { '0%': { transform: 'translateX(0%)' }, '100%': { transform: 'translateX(-100%)' } },
        marquee2: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(0%)' } },
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(99,102,241,0.3)',
        'glow':    '0 0 30px rgba(99,102,241,0.4)',
        'glow-lg': '0 0 60px rgba(99,102,241,0.5)',
        'glass':   '0 8px 32px rgba(0,0,0,0.12)',
        'card':    '0 4px 24px rgba(0,0,0,0.08)',
        'card-dark':'0 4px 24px rgba(0,0,0,0.4)',
      },
      backdropBlur: {
        xs: '2px',
      },
      screens: {
        xs: '475px',
      },
    },
  },
  plugins: [],
};
