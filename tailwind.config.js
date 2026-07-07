/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Plus Jakarta Sans', 'sans-serif'] },
      colors: {
        brand: { 50: '#eef4ff', 100: '#dce8ff', 500: '#1d4ed8', 600: '#1743b8', 700: '#123691' },
        teal: { 50: '#e6fbfa', 500: '#14b8a6', 600: '#0d9488' },
      },
      boxShadow: {
        soft: '0 4px 24px -6px rgba(23, 43, 99, 0.08)',
        card: '0 2px 10px -2px rgba(23, 43, 99, 0.06)',
      },
    },
  },
  plugins: [],
}
