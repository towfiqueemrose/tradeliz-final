/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./src/**/*.{html,js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          brand: {
            logo: "#E91E63",
            DEFAULT: "#00bfff",
            dark: "#0077b6",
          },
          accent: "#ff6b6b",
        },
      },
    },
    plugins: [],
  };
  