/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gold: '#F5A824',
        'gold-dark': '#C98A18',
        charcoal: '#0E0E10',
        card: '#15151A',
        'card-hover': '#1E1E26',
        cream: '#F5F4EF',
        muted: '#8888A0',
        border: '#2A2A38',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'ping-slow': {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.75' },
          '50%': { transform: 'scale(1.4)', opacity: '0' },
        },
      },
      animation: {
        ticker: 'ticker 30s linear infinite',
        'ping-slow': 'ping-slow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}

