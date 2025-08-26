/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-green': '#4CAF50',
        'wheat': '#F5DEB3',
        'desi-accent': '#8B4513',
      },
    },
  },
  plugins: [],
}