/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        roast: {
          50: '#FAF6F2',
          100: '#F2EAE1',
          200: '#E5D5C3',
          300: '#D1B69A',
          400: '#B88F69',
          500: '#9A6D48',
          600: '#7D5436',
          700: '#5F3E28',
          800: '#422A1B',
          900: '#27170E',
          950: '#140C08',
        },
        parchment: {
          50: '#FBF8F3',
          100: '#F5EFE6',
          200: '#EAE0D2',
          300: '#DDD0BE',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(100%)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        subtleZoom: {
          '0%': { transform: 'scale(1.02)' },
          '100%': { transform: 'scale(1.07)' },
        },
      },
      animation: {
        fadeUp: 'fadeUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        fadeIn: 'fadeIn 0.25s ease-out forwards',
        slideInRight: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        subtleZoom: 'subtleZoom 18s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
