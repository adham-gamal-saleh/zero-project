/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0e17",
        neon: "#00ff88",
      },
      fontFamily: {
        sans: ['"Space Grotesk"', "Cairo", "sans-serif"],
      },
    },
  },
  plugins: [],
};
