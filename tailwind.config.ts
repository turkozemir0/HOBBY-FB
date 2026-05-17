import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        night: "#17111F",
        pitch: "#FFF3D8",
        flame: "#FF5A2A",
        gold: "#FFD166",
        mint: "#4ECDC4",
        berry: "#EF476F",
        bone: "#FFF9EA",
        ink: "#241928",
        muted: "#8B7D78"
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"]
      },
      boxShadow: {
        fire: "0 0 28px rgba(255, 69, 0, 0.42)",
        panel: "0 24px 90px rgba(0, 0, 0, 0.38)"
      }
    }
  },
  plugins: []
};

export default config;
