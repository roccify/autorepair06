/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1f3a5f',
          'navy-dark': '#0d1b2a',
          'navy-mid': '#162d4a',
          yellow: '#f5b800',
          'yellow-light': '#ffd33d',
        },
      },
      fontFamily: {
        heading: ['"Barlow Condensed"', 'Oswald', 'sans-serif'],
        body: ['"Source Sans 3"', 'Helvetica', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
