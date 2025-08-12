/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dc-blue': '#0074D9',
        'dc-red': '#FF4136',
        'dc-gold': '#FFDC00',
      },
      fontFamily: {
        'hero': ['Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}