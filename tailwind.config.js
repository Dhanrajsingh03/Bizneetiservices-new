/** @type {import('tailwindcss').Config} */
const sans = ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'];

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fff4ed',
          100: '#ffe6d5',
          200: '#feccaa',
          300: '#fda568',
          400: '#fb7e3d',
          500: '#f95d15',
          600: '#ea430b',
          700: '#c2300c',
          800: '#9a2911',
          900: '#7c2612',
          950: '#431104',
        },
        ink: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#3d3d3d',
          950: '#0d0d0d',
        },
      },
      fontFamily: {
        display: sans,
        body: sans,
      },
    },
  },
  plugins: [],
};
