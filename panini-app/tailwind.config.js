/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { blue: '#003087', red: '#E3001B' },
      },
    },
  },
  plugins: [],
}
