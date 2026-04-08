import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#090808",
        velvet: "#161111",
        champagne: "#ead9c3",
        ivory: "#f7f1e8",
        rose: "#bf8d8f",
        gold: "#c4a06f",
        mist: "#b8aba1"
      },
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
        display: ['"Cormorant Garamond"', "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(196, 160, 111, 0.14)",
        velvet: "0 28px 80px rgba(0, 0, 0, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
