/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "media",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        dark2: "rgb(30 41 59)",
        dark3: "rgb(51 65 85)",
      },
      borderColor: {
        border2: "rgb(71 85 105 / 0.4)",
      },
      backgroundColor: {
        secondary: "rgb(51 65 80)",
      },
    },
  },
};
