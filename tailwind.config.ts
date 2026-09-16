import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: { sans: ["var(--font-inter)", "Arial", "sans-serif"] },
      colors: { ink: "#080b14" },
      boxShadow: { glow: "0 0 55px rgba(45, 212, 191, 0.12)" },
    },
  },
  plugins: [],
};

export default config;
