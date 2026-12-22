import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#0E4B9E",
          "blue-dark": "#072754",
          "blue-light": "#EBF2FC",
          green: "#009639",
          "green-dark": "#006B28",
          "green-light": "#E8F7EE",
          gold: "#F6A800",
          "gold-light": "#FFF6E0",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
        display: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(7, 39, 84, 0.08)",
        card: "0 4px 24px -4px rgba(14, 75, 158, 0.08)",
        "card-hover": "0 20px 40px -12px rgba(14, 75, 158, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
