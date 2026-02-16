export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        app: 'var(--color-bg)',
        card: 'var(--color-surface)',
        gold: 'var(--color-primary)',
        'text-main': 'var(--color-text-main)',
        'text-muted': 'var(--color-text-muted)',
      }
    },
  },
  plugins: [],
};
