/** @type {import('tailwindcss').Config} */
export default {
  content: ["./app/**/*.{js,jsx}", "./components/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        slateNight: "#060b1a",
        electricBlue: "#4cc9f0",
        neonMint: "#9ef0d9"
      },
      boxShadow: {
        halo: "0 0 70px rgba(76, 201, 240, 0.35)"
      }
    }
  },
  plugins: []
};
