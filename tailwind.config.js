/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F172A',
          50: '#F1F5F9',
          100: '#E2E8F0',
          200: '#CBD5E1',
          300: '#94A3B8',
          400: '#64748B',
          500: '#475569',
          600: '#334155',
          700: '#1E293B',
          800: '#172033',
          900: '#0F172A',
          950: '#080F1F',
        },
        emerald2: {
          DEFAULT: '#059669',
          600: '#047857',
          700: '#065F46',
        },
        gold: {
          DEFAULT: '#D97706',
          600: '#B45309',
        },
        crimson: {
          DEFAULT: '#DC2626',
          600: '#B91C1C',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        'shake-x': {
          '0%, 100%': { transform: 'translateX(0)' },
          '15%, 45%, 75%': { transform: 'translateX(-10px)' },
          '30%, 60%, 90%': { transform: 'translateX(10px)' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(5,150,105,0.55)' },
          '70%': { boxShadow: '0 0 0 22px rgba(5,150,105,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(5,150,105,0)' },
        },
        'flash-red': {
          '0%': { backgroundColor: 'rgba(220,38,38,0.18)' },
          '100%': { backgroundColor: 'transparent' },
        },
        'slide-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'pop-in': {
          '0%': { opacity: '0', transform: 'scale(0.85)' },
          '60%': { opacity: '1', transform: 'scale(1.04)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'confetti-fall': {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0' },
        },
        'float-up': {
          '0%': { opacity: '0', transform: 'translateY(8px) scale(0.9)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'shake-x': 'shake-x 0.5s ease-in-out',
        'pulse-ring': 'pulse-ring 0.7s ease-out',
        'flash-red': 'flash-red 0.6s ease-out',
        'slide-up': 'slide-up 0.4s cubic-bezier(0.16,1,0.3,1)',
        'fade-in': 'fade-in 0.4s ease-out',
        'pop-in': 'pop-in 0.35s cubic-bezier(0.16,1,0.3,1)',
        'confetti-fall': 'confetti-fall linear forwards',
        'float-up': 'float-up 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
