import type { Config } from 'tailwindcss';

// The app's own palette and type (HumanDetector frontend/app/globals.css and layout.tsx):
// near-black background, a slightly lighter surface, off-white text, grey for the quiet lines,
// the scanner green and the red of a rejection. Kept in sync by hand, since this is a separate
// Next.js project.
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0a0a0a',
        surface: '#141414',
        line: '#2a2a2a',
        foreground: '#f2f2f2',
        muted: '#8a8a8a',
        accent: '#00ff66',
        danger: '#ff4d4d',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
