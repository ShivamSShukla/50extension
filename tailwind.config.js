/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Playfair Display', 'serif'],
        body: ['Quicksand', 'sans-serif'],
      },
      colors: {
        blush: '#ffe6ef',
        cream: '#fff8f2',
        lilac: '#ebe5ff',
        sage: '#e5f5e7',
        petal: '#ffd7e2',
      },
      boxShadow: {
        bloom: '0 20px 50px rgba(255, 172, 202, 0.35)',
      },
    },
  },
  plugins: [],
};
