/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        nexiva: {
          dark:    '#5c4f57',
          muted:   '#9b8891',
          rose:    '#9b6670',
          salmon:  '#e09080',
          cream:   '#f5ddb0',
          light:   '#fdf6ee',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
