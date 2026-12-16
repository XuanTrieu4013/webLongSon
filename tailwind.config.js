/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAF9F5',
        paperAlt: '#F2F0E8',
        ink: '#141413',
        inkMuted: '#5C5B57',
        inkSubtle: '#8C8A82',
        hairline: '#E2DFD5',
        hairlineDark: '#2A2927',
        obsidian: '#111110',
        obsidianSoft: '#1B1A18',
        terracotta: '#C86D4D',
        slateBlock: '#3B5266',
        sageBlock: '#4C6454',
        ochreBlock: '#B5893D',
      },
      fontFamily: {
        serif: ['var(--font-newsreader)', 'Georgia', 'serif'],
        sans: ['var(--font-be-vietnam)', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
