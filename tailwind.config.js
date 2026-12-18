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
        pageBase: '#F7F9FF',
        ice: '#ECF4FF',
        iceHover: '#E2EFFF',
        iceBorder: '#CDE5FF',
        navy: '#00253E',
        navyBtn: '#173B57',
        tealBrand: '#006686',
        amberAccent: '#FFB873',
        amberHover: '#F5A65B',
        inkBody: '#0B1D2B',
        inkMuted: '#42474D',
        borderLine: '#C2C7CE',
      },
      fontFamily: {
        display: ['var(--font-be-vietnam)', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['var(--font-inter)', 'var(--font-be-vietnam)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
