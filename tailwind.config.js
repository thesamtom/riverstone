/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: '#2F4156',
        teal: '#567C8D',
        sky: '#C8D9E6',
        beige: '#F5EFEB',
      },
      fontFamily: {
        heading: ['Lora', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px rgba(47, 65, 86, 0.14)',
      },
    },
  },
  plugins: [],
}

