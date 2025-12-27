/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Outfit', 'sans-serif'],
        'serif': ['Source Serif 4', 'serif'],
      },
      colors: {
        aurora: {
          purple: 'hsl(270, 70%, 60%)',
          blue: 'hsl(210, 80%, 65%)',
          cyan: 'hsl(180, 70%, 55%)',
        },
        glass: {
          bg: 'hsla(240, 20%, 10%, 0.3)',
          border: 'hsla(240, 30%, 50%, 0.2)',
        },
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, hsl(270, 70%, 60%) 0%, hsl(210, 80%, 65%) 50%, hsl(180, 70%, 55%) 100%)',
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}

