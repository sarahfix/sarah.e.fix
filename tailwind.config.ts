import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["system-ui", "ui-sans-serif", "sans-serif"],
      },
      colors: {
        background: {
          DEFAULT: "#020617",
          light: "#f9fafb",
        },
        foreground: {
          DEFAULT: "#f9fafb",
          light: "#020617",
        },
        accent: {
          DEFAULT: "#38bdf8",
          soft: "#0f172a",
        },
      },
      boxShadow: {
        "soft-lg": "0 18px 45px rgba(15,23,42,0.45)",
      },
    },
  },
  plugins: [],
};

export default config;

