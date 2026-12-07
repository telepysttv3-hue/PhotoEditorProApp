/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: '#0D0F12',
          panel: '#161920',
          accent: '#3B82F6',
        },
      },
    },
  },
  plugins: [],
};
