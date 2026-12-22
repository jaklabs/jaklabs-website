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
        // JAK Showcase: the pass mark's ring, the flying chips, the scan line
        'pass-ring': '0 0 0 4px rgba(52,211,153,0.35)',
        'chip-purple': '0 10px 30px rgba(191,90,242,0.45)',
        'chip-green': '0 10px 30px rgba(52,211,153,0.45)',
        scan: '0 0 24px 6px rgba(191,90,242,0.6)',
      },
      colors: {
        background: '#0a0a0f',
        // the bezel around a device screenshot on /showcase
        device: '#1a1a24',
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
        // JAK Showcase hero: two rows of screens drifting past, and a pass mark
        // that lands on each in turn. Transform and opacity only.
        drift: 'drift 70s linear infinite',
        'drift-back': 'driftBack 80s linear infinite',
        passmark: 'passMark 6s ease-out infinite both',
        // the home page's last button: a ring that keeps calling
        'ping-slow': 'pingSlow 2.4s ease-out infinite',
      },
      keyframes: {
        drift: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        driftBack: { from: { transform: 'translateX(-50%)' }, to: { transform: 'translateX(0)' } },
        pingSlow: {
          '0%': { transform: 'scale(1)', opacity: '0.7' },
          '80%, 100%': { transform: 'scale(1.18, 1.35)', opacity: '0' },
        },
        passMark: {
          '0%, 30%': { transform: 'scale(0)', opacity: '0' },
          '36%': { transform: 'scale(1.25)', opacity: '1' },
          '42%, 88%': { transform: 'scale(1)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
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
