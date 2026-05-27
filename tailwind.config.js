/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
        body: ['DM Sans', 'sans-serif'],
      },
      colors: {
        ink: {
          900: '#0A0A0F',
          800: '#12121A',
          700: '#1C1C28',
          600: '#252535',
        },
        acid: {
          DEFAULT: '#C8FF00',
          dim: '#A3D100',
        },
        coral: '#FF6B6B',
        sky: '#00C2FF',
        violet: '#9B6FFF',
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease forwards',
        'slide-in': 'slideIn 0.4s ease forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: 0, transform: 'translateY(20px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        slideIn: {
          from: { opacity: 0, transform: 'translateX(-20px)' },
          to: { opacity: 1, transform: 'translateX(0)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200, 255, 0, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(200, 255, 0, 0.6)' },
        },
      },
    },
  },
  plugins: [],
}
