/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cafe: {
          50: '#FDFBF7',
          100: '#FAF4EB',
          200: '#F3E5D4',
          300: '#E7CEB3',
          400: '#D5AB84',
          500: '#BC8759',
          600: '#A46C41',
          700: '#855233',
          800: '#6D432C',
          900: '#4A2D1F',
          950: '#28170E',
        },
        warmGold: {
          400: '#FBBF24',
          500: '#F59E0B',
          600: '#D97706',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

