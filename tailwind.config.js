/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: { 500: "#f5b301", 600: "#d99e00" },
        ink: { 900: "#0b0f19", 800: "#111827", 700: "#1a2333" }
      },
      keyframes: {
        pulse2: { "0%,100%": { opacity: 1 }, "50%": { opacity: .35 } }
      },
      animation: { pulse2: "pulse2 1.6s ease-in-out infinite" }
    }
  },
  plugins: []
};
