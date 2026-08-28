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
          primary: "#0A3D7A", // Deep Industrial Blue
          accent: "#F57C00", // Molten Steel Orange
          dark: "#05070B", // Monumental Architectural Slate
          gray: "#6D6D6D", // Structural Steel Tone
          white: "#FFFFFF",
          "primary-glow": "rgba(10, 61, 122, 0.4)",
          "accent-glow": "rgba(245, 124, 0, 0.4)",
          "dark-card": "rgba(10, 15, 24, 0.75)",
          "dark-border": "rgba(109, 109, 109, 0.25)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "Space Grotesk", "sans-serif"],
        mono: ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "cad-grid": "linear-gradient(to right, rgba(109, 109, 109, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(109, 109, 109, 0.08) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
