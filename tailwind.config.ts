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
        // Primary: Fresh green palette
        primary: {
          50:  "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
        },
        // Secondary: Coral / light-red palette
        secondary: {
          50:  "#fff5f5",
          100: "#ffe0e0",
          200: "#ffc5c5",
          300: "#ff9a9a",
          400: "#ff6b6b",
          500: "#f94b4b",
          600: "#e82b2b",
          700: "#c41f1f",
          800: "#a21c1c",
          900: "#861d1d",
        },
        // Neutral backgrounds
        surface: {
          DEFAULT: "#ffffff",
          subtle:  "#f8fafc",
          muted:   "#f1f5f9",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in-right": {
          from: { opacity: "0", transform: "translateX(24px)" },
          to:   { opacity: "1", transform: "translateX(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.95)" },
          to:   { opacity: "1", transform: "scale(1)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
      animation: {
        "fade-in":        "fade-in 0.4s ease-out forwards",
        "slide-in-right": "slide-in-right 0.4s ease-out forwards",
        "scale-in":       "scale-in 0.3s ease-out forwards",
        shimmer:          "shimmer 1.6s infinite",
        float:            "float 3s ease-in-out infinite",
      },
      boxShadow: {
        card:    "0 2px 8px -2px rgba(0,0,0,0.08), 0 4px 16px -4px rgba(0,0,0,0.06)",
        "card-hover": "0 8px 24px -4px rgba(0,0,0,0.12), 0 16px 32px -8px rgba(0,0,0,0.08)",
        glow:    "0 0 0 3px rgba(34,197,94,0.25)",
        "glow-secondary": "0 0 0 3px rgba(249,75,75,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
