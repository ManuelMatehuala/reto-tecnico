/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/componentes/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'azul-marino': '#0A2540',
        'azul-cielo': '#7DD3FC',
        'verde-azulado': '#0D4F5C',
      },
    },
  },
  plugins: [],
}