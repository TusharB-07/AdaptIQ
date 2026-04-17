import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#050505',
        foreground: '#fcfcfc',
        primary: {
          DEFAULT: '#D4AF37', // Classic Gold
          glow: 'rgba(212, 175, 55, 0.3)',
        },
        secondary: {
          DEFAULT: '#F9E596', // Light Gold
          glow: 'rgba(249, 229, 150, 0.3)',
        },
        accent: {
          DEFAULT: '#AA7C11', // Deep Gold
        },
        glass: {
          fill: 'rgba(212, 175, 55, 0.03)',
          border: 'rgba(212, 175, 55, 0.15)',
          hover: 'rgba(212, 175, 55, 0.08)',
        }
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        heading: ['Clash Display', 'sans-serif'],
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.6)',
        'glass-hover': '0 8px 32px 0 rgba(212, 175, 55, 0.15)',
        'neon-gold': '0 0 20px rgba(212, 175, 55, 0.3)',
        'neon-light-gold': '0 0 20px rgba(249, 229, 150, 0.3)',
      },
      backdropBlur: {
        'xs': '2px',
        'glass': '24px',
      }
    },
  },
  plugins: [],
}
export default config
