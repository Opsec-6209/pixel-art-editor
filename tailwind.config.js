/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
      },
      colors: {
        retro: {
          bg: '#2a2a3e',
          panel: '#1a1a2e',
          border: '#5a4a8a',
          text: '#e0e0ff',
          accent: '#ff6b9d',
        },
      },
    },
  },
  plugins: [],
}
