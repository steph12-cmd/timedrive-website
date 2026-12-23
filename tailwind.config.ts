import type { Config } from "tailwindcss";

// Brand colours are taken from the TimeDrive logo: orange + blue.
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#0A1424", soft: "#13223B", line: "#1F2A47" },
        brand: { DEFAULT: "#E8741E", dark: "#C85F10", light: "#FDEBDC" },
        blue: { DEFAULT: "#1A64AA", dark: "#134B84" },
        paper: "#F6F7F9",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,20,36,.06), 0 8px 24px rgba(10,20,36,.08)",
      },
    },
  },
  plugins: [],
};
export default config;
