import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111815",
        forest: "#1E3B32",
        paper: "#F4F0E8",
        cream: "#FCFAF5",
        clay: "#D96C45",
        sage: "#CAD6C4",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "sans-serif",
        ],
        display: ["var(--font-playfair)", "Georgia", "Cambria", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
