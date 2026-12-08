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
        // One surface colour for the whole site. The homepage sections painted
        // #07070b over a #0a0a0f body, so every other page sat a shade lighter
        // than the one it linked to. 8 Dec 2026.
        background: '#07070b',
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#a855f7', // Neon purple
          light: '#c084fc',
          dark: '#9333ea',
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
        // ⚠️ THE `neon` PALETTE WAS DELETED 8 Dec 2026 — purple #bf5af2, pink
        // #ff2d92, cyan #00ffff, blue #0088ff. It is recorded here rather than
        // only in git because the point is that it must not come back.
        //
        // It could not be removed on 7 Dec when the homepage was rebuilt: 14
        // other pages still referenced it, so deleting it then would have
        // silently dropped colours across the site (Tailwind emits nothing for
        // an unknown token — no error, just a page that renders slightly
        // wrong). It went only once a sweep confirmed ZERO references in src.
        //
        // Four accent hues meant colour encoded nothing. The site now has one
        // accent, `primary`, and emphasis comes from size, weight and space.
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
      },
      keyframes: {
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
