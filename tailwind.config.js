/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          chocolate: '#3B2418',
          rich: '#5A3825',
          gold: '#D4AF6A',
          goldpale: '#E8D5A3',
          goldmetal: '#B89245',
          ivory: '#FAF7F0',
          cream: '#F2EBDD',
        },
      },
      fontFamily: {
        serif: ['"Source Serif 4"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(59,36,24,0.08), 0 4px 16px rgba(59,36,24,0.06)',
        'card-hover': '0 4px 8px rgba(59,36,24,0.10), 0 12px 32px rgba(59,36,24,0.12)',
      },
    },
  },
  plugins: [],
};
