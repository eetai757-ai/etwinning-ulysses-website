/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#123B5D', 700: '#0d2c47', 900: '#081c2e' },
        sea: '#277DA1',
        turquoise: '#48B8B0',
        sand: { DEFAULT: '#E9D5B3', 100: '#F4EAD8' },
        ivory: '#FAF8F2',
        terracotta: { DEFAULT: '#C96F4A', 700: '#A9573A' },
        ink: '#243447',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', 'system-ui', 'sans-serif'],
      },
      boxShadow: { soft: '0 10px 30px -12px rgba(18,59,93,0.25)' },
      keyframes: {
        bob: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
        drift: { '0%,100%': { transform: 'translateX(0)' }, '50%': { transform: 'translateX(10px)' } },
      },
      animation: { bob: 'bob 5s ease-in-out infinite', drift: 'drift 9s ease-in-out infinite' },
    },
  },
  plugins: [],
}
