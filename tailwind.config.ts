import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kraft-50': '#FFFBF0',
        'kraft-100': '#FFF5DC',
        'kraft-200': '#FFEDB8',
        'kraft-300': '#FFE08A',
        'bandeira-red': '#D62828',
        'bandeira-redDark': '#9D0208',
        'bandeira-yellow': '#FCBF49',
        'bandeira-yellowDark': '#F77F00',
        'bandeira-green': '#2A9D8F',
        'bandeira-greenDark': '#1B5E55',
        fogueira: '#6B4423',
        'fogueira-dark': '#3D2817',
      },
      fontFamily: {
        display: ['var(--font-lilita)', 'cursive'],
        body: ['var(--font-nunito)', 'sans-serif'],
      },
      boxShadow: {
        chunky: '0 6px 0 rgba(61,40,23,0.2)',
        'chunky-sm': '0 4px 0 rgba(61,40,23,0.15)',
        'chunky-hover': '0 3px 0 rgba(61,40,23,0.2)',
      },
      keyframes: {
        sway: {
          '0%, 100%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(4deg)' },
        },
        rise: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'toast-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        sway: 'sway 3s ease-in-out infinite',
        rise: 'rise 0.4s ease-out forwards',
        'toast-in': 'toast-in 0.25s ease-out forwards',
      },
    },
  },
  safelist: [
    'bg-bandeira-yellow', 'bg-bandeira-red', 'bg-bandeira-yellowDark', 'bg-bandeira-green',
    'bg-bandeira-greenDark', 'bg-bandeira-redDark',
    'text-bandeira-yellow', 'text-bandeira-red', 'text-bandeira-green',
    'border-bandeira-yellow', 'border-bandeira-red', 'border-bandeira-green', 'border-bandeira-yellowDark',
  ],
  plugins: [],
};

export default config;
