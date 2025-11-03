/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          green: '#2D8659',
          orange: '#FF9F43',
          blue: '#1E3A5F',
        }
      }
    },
  },
  plugins: [],
}
