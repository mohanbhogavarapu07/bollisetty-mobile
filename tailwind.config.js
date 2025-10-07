/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./App.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FFD700',
        secondary: '#FFA500', 
        background: '#2C2C2C',
        cardBackground: '#3C3C3C',
        border: '#555555',
      },
    },
  },
  plugins: [],
}
