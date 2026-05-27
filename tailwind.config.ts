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
        // Dark premium night sky
        'night-900': '#0A0A1A',
        'night-800': '#12122b',
        'night-700': '#1b1b3d',
        
        // Glass backgrounds
        'glass-white': 'rgba(255, 255, 255, 0.05)',
        'glass-white-hover': 'rgba(255, 255, 255, 0.1)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',

        // Neon / Premium accents
        'neon-red': '#FF2A54',
        'neon-redDark': '#D9183B',
        'neon-yellow': '#FFD700',
        'neon-yellowDark': '#CCAA00',
        'neon-green': '#00FFA3',
        'neon-greenDark': '#00CC82',
        
        // Mapping old bandeira colors to neon to avoid breaking existing safe classes if needed, 
        // but we will use the new neon ones in the refactored code.
        'bandeira-red': '#FF2A54',
        'bandeira-redDark': '#D9183B',
        'bandeira-yellow': '#FFD700',
        'bandeira-yellowDark': '#CCAA00',
        'bandeira-green': '#00FFA3',
        'bandeira-greenDark': '#00CC82',
        'kraft-100': '#1b1b3d',
        'kraft-200': '#29295c',
        'kraft-300': '#4a4a8f',
        'fogueira': '#FFB067',
        'fogueira-dark': '#1b1b3d',
      },
      fontFamily: {
        display: ['var(--font-outfit)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        'glow-red': '0 0 20px rgba(255, 42, 84, 0.4)',
        'glow-yellow': '0 0 20px rgba(255, 215, 0, 0.4)',
        'glow-green': '0 0 20px rgba(0, 255, 163, 0.4)',
        'glow-white': '0 0 15px rgba(255, 255, 255, 0.15)',
        'glass': '0 4px 30px rgba(0, 0, 0, 0.5)',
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
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' },
        }
      },
      animation: {
        sway: 'sway 3s ease-in-out infinite',
        rise: 'rise 0.4s ease-out forwards',
        'toast-in': 'toast-in 0.25s ease-out forwards',
        'pulse-glow': 'pulseGlow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass-gradient': 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
      }
    },
  },
  safelist: [
    'bg-bandeira-yellow', 'bg-bandeira-red', 'bg-bandeira-yellowDark', 'bg-bandeira-green',
    'bg-bandeira-greenDark', 'bg-bandeira-redDark',
    'text-bandeira-yellow', 'text-bandeira-red', 'text-bandeira-green',
    'border-bandeira-yellow', 'border-bandeira-red', 'border-bandeira-green', 'border-bandeira-yellowDark',
    'bg-neon-yellow', 'bg-neon-red', 'bg-neon-green',
    'text-neon-yellow', 'text-neon-red', 'text-neon-green',
  ],
  plugins: [],
};

export default config;
