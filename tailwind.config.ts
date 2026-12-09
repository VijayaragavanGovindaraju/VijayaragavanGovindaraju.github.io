import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FAFAFA', surface: '#FFFFFF', line: '#E2E8F0', ink: '#0F172A', muted: '#64748B',
        brand: '#7C3AED', 'violet-light': '#8B5CF6', 'violet-tint': '#F5F3FF',
        coral: '#F87171', sky: '#38BDF8', mint: '#4ADE80', amber: '#FACC15', magenta: '#F472B6',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
    },
  },
} satisfies Config
