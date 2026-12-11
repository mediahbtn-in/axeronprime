import type { Config } from "tailwindcss";
import typography from "@tailwindcss/typography";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: { DEFAULT: "1.25rem", lg: "2rem" }, screens: { "2xl": "1280px" } },
    extend: {
      colors: {
        midnight: "#101C2C",
        navy: { DEFAULT: "#142B45", 700: "#1B3757", 600: "#24466D" },
        emerald: { DEFAULT: "#00B88A", 600: "#009E77", 700: "#00845F", soft: "#DCEFE9" },
        gold: { DEFAULT: "#D9A93A", light: "#F2CF6B", dark: "#A87C1E" },
        ink: "#14202E",
        muted: "#687586",
        surface: "#F5F7FA",
        line: "#E4E8EE",
        loss: "#E5484D",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-manrope)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(16,28,44,.04), 0 8px 24px -12px rgba(16,28,44,.12)",
        lift: "0 2px 4px rgba(16,28,44,.05), 0 24px 48px -20px rgba(16,28,44,.25)",
      },
      keyframes: {
        draw: { from: { strokeDashoffset: "1200" }, to: { strokeDashoffset: "0" } },
        floaty: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
        fadeUp: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "none" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        menu: { from: { opacity: "0", transform: "translateY(-6px)" }, to: { opacity: "1", transform: "none" } },
      },
      animation: {
        draw: "draw 2.4s ease-out forwards",
        floaty: "floaty 6s ease-in-out infinite",
        fadeUp: "fadeUp .6s ease-out both",
        menu: "menu .18s ease-out both",
        fadeIn: "fadeIn .35s ease-out both",
      },
    },
  },
  plugins: [typography],
} satisfies Config;
