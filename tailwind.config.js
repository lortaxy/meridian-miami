/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: { ivory: '#f6f1e9', ink: '#161513', sand: '#e4dac8', beige: '#cdbfa6', champagne: '#b4955b' },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        drip: {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '50%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '51%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
        fadeIn: { from: { opacity: 0 } },
        rise: { from: { opacity: 0, transform: 'translateY(24px)' } },
      },
      animation: { drip: 'drip 2.4s ease-in-out infinite', fadeIn: 'fadeIn .3s ease', rise: 'rise .45s cubic-bezier(.2,.7,.2,1)' },
    },
  },
  plugins: [],
}
