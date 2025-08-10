/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: '#0F766E',
        secondary: '#F4E4C1',
        accent: '#10B981',
        warning: '#F59E0B',
        error: '#EF4444',
        sand: '#F4E4C1',
        teal: {
          DEFAULT: '#0F766E',
          light: '#14B8A6',
          dark: '#0A5A53'
        }
      },
      fontFamily: {
        arabic: ['IBM Plex Sans Arabic', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

