/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './*.{ts,tsx}', './components/**/*.{ts,tsx}', './contexts/**/*.{ts,tsx}', './services/**/*.{ts,tsx}', './utils/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif TC"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      colors: {
        paper: '#F9F8F4', // Warm off-white
        ink: '#1C1917',   // Soft black
        highlight: '#FDE047', // Marker yellow
        stone: '#E7E5E4',
        accent: '#2563EB', // Professional Blue
      },
      boxShadow: {
        'monocle': '4px 4px 0px 0px rgba(28, 25, 23, 1)',
        'monocle-sm': '2px 2px 0px 0px rgba(28, 25, 23, 1)',
      }
    }
  },
  plugins: [],
};
