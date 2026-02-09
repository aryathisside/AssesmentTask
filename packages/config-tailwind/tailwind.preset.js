/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { addDynamicIconSelectors } from '@iconify/tailwind';
// import ssr from "@tailwind-compiler/ssr";

const TAILWIND_PLUGINS = [
  require('@tailwindcss/aspect-ratio'),
  require('@tailwindcss/forms'),
  require('@tailwindcss/typography'),
  require('@tailwind-compiler/ssr').config(),
];
const CUSTOM_PLUGINS = [addDynamicIconSelectors()];

// ssr.config();

/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],

  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1400px',
      },
    },

    extend: {
      colors: {
        // Brand system
        brand: {
          DEFAULT: '#6366f1',
          foreground: '#ffffff',
        },

        // Semantic system (scales better than raw colors)
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        muted: 'hsl(var(--muted))',
        card: 'hsl(var(--card))',
        border: 'hsl(var(--border))',

        // Status
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },

      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        body: ['Poppins', 'sans-serif'],
      },

      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },

      keyframes: {
        accordionDown: {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        accordionUp: {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
      },

      animation: {
        accordionDown: 'accordionDown 0.2s ease-out',
        accordionUp: 'accordionUp 0.2s ease-out',
        fadeIn: 'fadeIn 0.3s ease-in-out',
      },
    },
  },
  plugins: [...TAILWIND_PLUGINS, ...CUSTOM_PLUGINS],
};
