/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'chess-dark': '#1A1A1A',
        'chess-orange': '#FF6B00',
        'chess-gold': '#FFC107',
        'chess-white': '#FFFFFF',
      },
    },
  },
  plugins: [],
}
