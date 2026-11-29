/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        night: {
          950: '#030b1a',
          900: '#050d1f',
          800: '#081426',
          700: '#0c1f38',
          600: '#12294a',
          500: '#1a3558',
        },
        electric: {
          DEFAULT: '#2f7bff',
          400: '#4f93ff',
          500: '#2f7bff',
          600: '#1e63e9',
          700: '#1550c7',
        },
        cyan: {
          glow: '#22d3ee',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(34, 211, 238, 0.25)',
        'glow-sm': '0 0 18px rgba(47, 123, 255, 0.35)',
        card: '0 18px 50px rgba(0, 0, 0, 0.45)',
      },
      backgroundImage: {
        'grid-circuit':
          'radial-gradient(circle at 1px 1px, rgba(125,211,252,0.09) 1px, transparent 0)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        marquee: 'marquee 30s linear infinite',
        'float-y': 'floatY 6s ease-in-out infinite',
        scan: 'scan 3.5s linear infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        scan: {
          '0%': { top: '-10%' },
          '100%': { top: '110%' },
        },
      },
    },
  },
  plugins: [],
}
