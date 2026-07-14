/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4fb',
          100: '#d6e4f5',
          200: '#a8c4ea',
          300: '#6f9bdc',
          400: '#3f74c9',
          500: '#1f56b0',
          600: '#003f8c',
          700: '#003366',
          800: '#002a52',
          900: '#001f3f',
        },
        teal: {
          50: '#effcf9',
          100: '#cbf7ee',
          200: '#99eedd',
          300: '#5fdcc8',
          400: '#2cc3b0',
          500: '#13a99a',
          600: '#0c877e',
          700: '#0f6b65',
          800: '#115552',
          900: '#114745',
        },
        gold: {
          50: '#fdf9ed',
          100: '#f9efc9',
          200: '#f3dd90',
          300: '#ecc557',
          400: '#e6b032',
          500: '#d4951f',
          600: '#b87317',
          700: '#935316',
          800: '#7a4219',
          900: '#683819',
        },
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Plus Jakarta Sans', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 8px -2px rgba(0,51,102,0.08), 0 8px 24px -4px rgba(0,51,102,0.06)',
        card: '0 1px 2px rgba(0,51,102,0.04), 0 12px 32px -8px rgba(0,51,102,0.12)',
        glow: '0 0 0 1px rgba(0,51,102,0.06), 0 20px 48px -12px rgba(0,51,102,0.25)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.3)', opacity: '0' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.8s ease-out both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
};
