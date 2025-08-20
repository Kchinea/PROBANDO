/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          // Verdes
          "g-50": "#f0fce9",
          "g-100": "#ddf8cf",
          "g-200": "#bcf2a4",
          "g-300": "#a6ec89",
          "g-400": "#6dd942",
          "g-500": "#4cbf23",
          "g-600": "#379818",
          "g-700": "#2c7417",
          "g-800": "#275c18",
          "g-900": "#244e19",
          "g-950": "#0e2b08",
          // Naranjas
          "o-50": "#fef8ec",
          "o-100": "#fcebc9",
          "o-200": "#fad48d",
          "o-300": "#f7b852",
          "o-400": "#f59f2a",
          "o-500": "#e57710",
          "o-600": "#d35a0c",
          "o-700": "#af3d0e",
          "o-800": "#8e2f12",
          "o-900": "#752812",
          "o-950": "#431205",
        },
      },
    },
  },
  plugins: [],
}
