import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 900: '#0b1220', 700: '#1e3a8a', 500: '#2563eb' },
      },
    },
  },
  plugins: [],
} satisfies Config;
