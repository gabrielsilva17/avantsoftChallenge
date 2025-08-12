import type { Config } from 'tailwindcss'

const brand = {
  primary: "#16A34A",
  primary600: "#16A34A", 
  primary700: "#15803D",
  primary950: "#052E16",
  bg: "#0B1220",
  surface: "#0F172A",
  border: "#334155",
  text: "#E5E7EB",
  muted: "#94A3B8",
  white: "#FFFFFF",
  accent: "#22D3EE"
}

const config: Config = {
  darkMode: 'class',
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        border: brand.border,
        input: brand.border,
        ring: brand.primary,
        background: brand.bg,
        foreground: brand.text,
        primary: {
          DEFAULT: brand.primary,
          foreground: brand.white,
          600: brand.primary600,
          700: brand.primary700,
          950: brand.primary950,
        },
        secondary: {
          DEFAULT: brand.surface,
          foreground: brand.text,
        },
        destructive: {
          DEFAULT: '#DC2626',
          foreground: brand.white,
        },
        muted: {
          DEFAULT: brand.surface,
          foreground: brand.muted,
        },
        accent: {
          DEFAULT: brand.accent,
          foreground: brand.bg,
        },
        popover: {
          DEFAULT: brand.surface,
          foreground: brand.text,
        },
        card: {
          DEFAULT: brand.surface,
          foreground: brand.text,
        },
        // Custom brand colors
        bg: brand.bg,
        surface: brand.surface,
        text: brand.text,
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    require('@tailwindcss/forms'),
  ],
}

export default config