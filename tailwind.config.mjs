/** @type {import('tailwindcss').Config} */
// True Black design tokens, shared with the Vesta web UI (Vesta-UI-PRD §2.1).
// Neutral surfaces only (equal RGB channels); amber marks the primary action and selection.
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        surface: {
          0: '#000000', // canvas
          1: '#080808', // header, footer, code
          2: '#0D0D0D', // panel
          3: '#141414', // raised: menus, table headers, selected nav
          4: '#1A1A1A', // hover
          5: '#242424',
        },
        border: {
          DEFAULT: '#242424',
          subtle: '#1A1A1A',
          hover: '#2E2E2E',
          strong: '#666666', // control edge
        },
        accent: {
          DEFAULT: '#FF9500',
          hover: '#FFAA33',
        },
        'on-accent': '#000000',
        text: {
          primary: '#FAFAFA',
          secondary: '#A3A3A3',
          tertiary: '#858585', // muted: canvas or panel only
          quaternary: '#5C5C5C', // decorative, never body text
          inverse: '#000000',
        },
        status: {
          success: '#34D399',
          warning: '#FBBF24',
          danger: '#F87171',
          info: '#60A5FA',
        },
      },
      fontFamily: {
        sans: ['"Geist Variable"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono Variable"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        meta: ['13px', '18px'],
        tech: ['13px', '20px'],
      },
      borderRadius: {
        panel: '12px',
        control: '8px',
        badge: '6px',
      },
      transitionDuration: {
        DEFAULT: '140ms',
      },
      animation: {
        'fade-in': 'fadeIn 160ms ease-out both',
        blink: 'blink 1s steps(2) infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};
