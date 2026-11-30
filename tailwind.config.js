/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          100: '#FDF8E7',
          200: '#F9ECC2',
          300: '#EED68E',
          400: '#E1BC55',
          500: '#D4AF37', // Metallic Gold
          600: '#B89626',
          700: '#8E7319',
          800: '#675212',
          900: '#3D3008',
        },
        cream: '#FAF7F2',
        sand: '#F3EFE6',
        dark: {
          900: '#0F1012',
          800: '#17191C',
          700: '#23262B',
          600: '#2F333A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
