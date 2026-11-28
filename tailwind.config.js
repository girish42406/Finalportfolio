/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0D14",
        surface: "#131726",
        line: "#242A44",
        copy: "#ECEAF4",
        muted: "#A1A7C0",
        purple: "#A78BFA",
        teal: "#5EEAD4",
      },
      fontFamily: {
        sans: ["Kanit", "sans-serif"],
      },
    },
  },
  plugins: [],
};
