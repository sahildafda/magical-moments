/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Playfair Display"', '"Cormorant Garamond"', 'serif'],
        'editorial': ['"Cormorant Garamond"', 'serif'],
        'script': ['"Great Vibes"', '"Dancing Script"', 'cursive'],
        'handwriting': ['"Dancing Script"', 'cursive'],
        'body': ['"Plus Jakarta Sans"', 'sans-serif'],
        'modern': ['"Syne"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        'rose': {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
          700: '#be123c',
          800: '#9f1239',
          900: '#881337',
        },
        'champagne': {
          50: '#fbf9f5',
          100: '#f6efe4',
          200: '#ebdcc4',
          300: '#dec29b',
          400: '#cfa46e',
          500: '#c28a4d',
          600: '#a8703b',
          700: '#8b5831',
          800: '#72482c',
          900: '#5e3c27',
        },
        'emeraldLuxe': {
          900: '#0f2922',
          800: '#163b31',
          700: '#1d4d40',
        }
      },
      animation: {
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
}
