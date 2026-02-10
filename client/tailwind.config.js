/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff4d00',
        secondary: '#ff8533',
        accent: '#00ff85',
        dark: '#0a0a0a',
        'card-bg': 'rgba(22, 27, 34, 0.9)',
      },
      fontFamily: {
        'rajdhani': ['Rajdhani', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(45deg, #ff4d00, #ff8533)',
        'gradient-accent': 'linear-gradient(45deg, #00ff85, #00ffcc)',
      },
    },
  },
  plugins: [],
}


