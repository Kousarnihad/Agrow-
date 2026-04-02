/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#1e293b', // slate-800
          light: '#f8fafc', // slate-50
          primary: '#eab308', // yellow-500 (industrial vibe)
          secondary: '#334155', // slate-700
        }
      }
    },
  },
  plugins: [],
}
