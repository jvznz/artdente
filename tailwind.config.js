import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // hover só em aparelho com mouse: no celular o toque não fica "preso" no estado de hover
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        imperial: {
          50: '#F2F7F4',
          100: '#E1EDE6',
          200: '#C2DBCB',
          300: '#94C0A6',
          400: '#5F9E7B',
          500: '#1F5A3B',
          600: '#194B31',
          700: '#143826', // Verde Imperial Oficial ArtDente
          800: '#0E291C',
          900: '#091C13',
          950: '#05110B',
        },
        gold: {
          50: '#FDFBF7',
          100: '#F9F4EB',
          200: '#F0E5D0',
          300: '#E0CCA3',
          400: '#D2B376',
          500: '#C5A059', // Dourado Nobre Oficial ArtDente
          600: '#B08B44',
          700: '#8E6D30',
          800: '#6C5123',
          900: '#483516',
        },
        alabaster: '#F5F6F1',
        linen: '#ECEEE6',
        charcoal: '#17201B',
        letreiro: '#2F7A4D',
      },
      fontFamily: {
        serif: ['"Marcellus"', 'Georgia', 'serif'],
        sans: ['"Schibsted Grotesk"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -18px rgba(14, 41, 28, 0.14)',
        soft: '0 10px 30px -12px rgba(14, 41, 28, 0.08)',
        gold: '0 12px 32px -10px rgba(197, 160, 89, 0.35)',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'subtle-float': 'subtleFloat 6s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(22px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        subtleFloat: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
