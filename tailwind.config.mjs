import typography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          taupe: '#6B5F53',
          'taupe-dark': '#4A4039',
          'taupe-light': '#F0EDE8',
          forest: '#334629',
          'forest-dark': '#243320',
          'forest-light': '#E8EDE4',
          stone: '#9E9089',
          black: '#000000',
          offwhite: '#FAF9F7',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      typography: (theme) => ({
        DEFAULT: {
          css: {
            color: theme('colors.brand.black'),
            a: { color: theme('colors.brand.forest') },
            'a:hover': { color: theme('colors.brand.forest-dark') },
            h1: { fontFamily: '"Playfair Display", Georgia, serif', color: theme('colors.brand.black') },
            h2: { fontFamily: '"Playfair Display", Georgia, serif', color: theme('colors.brand.black') },
            h3: { fontFamily: '"Playfair Display", Georgia, serif', color: theme('colors.brand.black') },
          },
        },
      }),
    },
  },
  plugins: [typography],
};
