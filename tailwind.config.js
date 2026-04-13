/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bgBase: '#f4f7fb',
        bgSurface: '#ffffff',
        bgElevated: '#eef3ff',
        borderMain: '#d3dceb',
        borderSubtle: '#e7edf7',
        textPrimary: '#1b2b4b',
        textSecondary: '#415477',
        textTertiary: '#6b7b99',
        accent: '#1f6feb',
        accentGreen: '#1f9d62',
        accentSubtle: 'rgba(31, 111, 235, 0.10)',
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['IBM Plex Mono', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};
