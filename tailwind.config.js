export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#16323a',
        deep: '#1f4650',
        teal: '#3f9c92',
        mint: '#7ec8bb',
        accent: '#ee8724',
        page: '#f4f6f5',
      },
      fontFamily: {
        sans: ["'IBM Plex Sans'", 'system-ui', 'sans-serif'],
        mono: ["'IBM Plex Mono'", 'monospace'],
      },
    },
  },
  plugins: [],
};
