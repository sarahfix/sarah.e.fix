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
          DEFAULT: "#1a1a1a",
          light: "#f4f4f4",
        },
        foreground: {
          DEFAULT: "#eaeaea",
          light: "#1a1a1a",
        },
        charcoal: {
          DEFAULT: "#1a1a1a",
          soft: "#2a2a2a",
          muted: "#3d3d3d",
        },
        sage: {
          50: "#f4f7f4",
          100: "#e4ebe3",
          200: "#c9d7c7",
          300: "#a8bfa5",
          400: "#9bb896",
          500: "#8fae8b",
          600: "#6f8f6c",
          700: "#587355",
          800: "#475c45",
          900: "#3a4a39",
        },
        accent: {
          DEFAULT: "#8fae8b",
          soft: "#2a2a2a",
          muted: "#6f8f6c",
        },
      },
      boxShadow: {
        "soft-lg": "0 18px 45px rgba(26, 26, 26, 0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
