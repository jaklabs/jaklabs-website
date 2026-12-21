import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // The lift under a product screenshot (ProductShot, IndustryStory).
      boxShadow: {
        shot: '0 30px 70px -25px rgba(0, 0, 0, 0.7)',
        // the lit step dot in Signed to Paid
        'glow-step': '0 0 24px rgba(191,90,242,0.55)',
      },
      colors: {
        background: '#0a0a0f',
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#a855f7', // Neon purple
          light: '#c084fc',
          dark: '#9333ea', // ⚠️ the FILL for white-text buttons: #a855f7 is 3.96:1, under 4.5
          deep: '#7e22ce', // button hover, 6.98:1 with white
        },
        secondary: {
          DEFAULT: '#1a1a24',
          light: '#2a2a38',
          dark: '#12121a',
        },
        accent: {
          purple: '#a855f7',
          pink: '#ec4899',
          cyan: '#22d3ee',
          blue: '#3b82f6',
          coral: '#f97316',
        },
        muted: {
          DEFAULT: '#71717a',
          foreground: '#a1a1aa',
        },
        neon: {
          purple: '#bf5af2',
          pink: '#ff2d92',
          cyan: '#00ffff',
          blue: '#0088ff',
        },
    },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        // Signed to Paid: a work order read top to bottom, held, then back up.
        readorder: 'readOrder 14s ease-in-out infinite',
      },
      keyframes: {
        readOrder: {
          '0%, 18%': { transform: 'translateY(0)' },
          '55%, 75%': { transform: 'translateY(-9.5%)' },
          '100%': { transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
