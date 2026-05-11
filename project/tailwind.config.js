/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: {
          50:  '#FAF8F4',
          100: '#F5F0E8',
          200: '#EDE4D0',
          300: '#DDD0B8',
          400: '#C8B89A',
          500: '#B09878',
        },
        brown: {
          50:  '#F4EDE4',
          100: '#E8D8C4',
          200: '#D4BA98',
          300: '#BC9A6C',
          400: '#A07E50',
          500: '#8B6B3D',
          600: '#735530',
          700: '#5C4126',
          800: '#44301C',
          900: '#2E2012',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease forwards',
        'slide-up': 'slideUp 0.7s ease forwards',
        'slide-left': 'slideLeft 0.7s ease forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        slideLeft: {
          from: { opacity: '0', transform: 'translateX(-30px)' },
          to:   { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [],
};
