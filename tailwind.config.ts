import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A0F1E", soft: "#121A30", line: "#1F2A47" },
        brand: { DEFAULT: "#FF7A1A", dark: "#E0630A", light: "#FFE8D6" },
        signal: "#38BDF8",
        paper: "#F7F5F0",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,15,30,.06), 0 8px 24px rgba(10,15,30,.08)",
      },
    },
  },
  plugins: [],
};
export default config;
