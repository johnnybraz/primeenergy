import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        prime: {
          green: '#16a34a',
          dark: '#14532d',
        },
      },
    },
  },
  plugins: [],
} satisfies Config
