import typography from '@tailwindcss/typography'
const v = (n) => `rgb(var(--${n}) / <alpha-value>)`
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] },
      colors: { bg: v('bg'), surface: v('surface'), raised: v('raised'), line: v('line'), ink: v('ink'), muted: v('muted'), brand: v('brand'), 'brand-soft': v('brand-soft'), ok: v('ok'), bad: v('bad') },
      boxShadow: { panel: '0 1px 2px rgb(var(--shadow) / .06), 0 10px 28px -14px rgb(var(--shadow) / .22)' },
    },
  },
  plugins: [typography],
}
