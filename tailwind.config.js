/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "grid-line": "#1E1E28",
        "cyan-glow": "#00D9FF",
      },
      animation: {
        "pulse-custom": "pulse-custom 2s ease-in-out infinite",
        shake: "shake 0.5s ease-in-out infinite",
        "slide-up": "slide-up 1s ease-out",
        "fade-in": "fade-in 1s ease-in",
        "spin-custom": "spin-custom 2s linear infinite",
      },
      keyframes: {
        "pulse-custom": {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.1)", opacity: "0.8" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-5px)" },
          "75%": { transform: "translateX(5px)" },
        },
        "slide-up": {
          "0%": { transform: "translateY(100px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "spin-custom": {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
    },
  },
  plugins: [],
};
