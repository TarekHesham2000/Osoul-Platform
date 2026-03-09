/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./OsoulPlatform.jsx" // عشان يقرأ الكلاسات من الملف بتاعك
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          500: '#D4AF37', // لون الذهب الأساسي لمنصة أصول
          600: '#B8860B',
        }
      }
    },
  },
  plugins: [],
}