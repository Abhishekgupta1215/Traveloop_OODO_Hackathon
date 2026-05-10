/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'travel-pink': '#F9B2D7',
        'travel-blue': '#CFECF3',
        'travel-green': '#DAF9DE',
        'travel-yellow': '#F6FFDC',
      },
      fontFamily: {
        'outfit': ['Outfit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
