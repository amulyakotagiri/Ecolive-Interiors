import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#050505",
        carbon: "#111111",
        graphite: "#1b1b1c",
        champagne: "#f6e4bd",
        aureate: "#c8a45d",
        ivory: "#fbf6ec",
        pearl: "#f3ead8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "gold-glow": "0 0 48px rgba(200,164,93,0.28)",
        "glass": "inset 0 1px 0 rgba(255,255,255,0.18), 0 24px 80px rgba(0,0,0,0.24)",
      },
      backgroundImage: {
        "gold-radial": "radial-gradient(circle at center, rgba(246,228,189,0.42), rgba(200,164,93,0.08) 42%, transparent 70%)",
      },
    },
  },
  plugins: [],
};

export default config;
