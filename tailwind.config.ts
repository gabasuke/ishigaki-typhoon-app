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
        ocean: {
          deep: "#040d18",
          mid: "#071528",
          card: "#0a1e35",
          border: "#1a3a5c",
        },
        aqua: {
          DEFAULT: "#00d4c8",
          dim: "#007a73",
          glow: "rgba(0,212,200,0.15)",
        },
        alert: {
          safe: "#00d47a",
          watch: "#f59e0b",
          danger: "#ef4444",
        },
        text: {
          primary: "#d9ecf7",
          muted: "#567a96",
          dim: "#2d5a7a",
        },
      },
      fontFamily: {
        display: ["var(--font-oswald)", "sans-serif"],
        body: ["var(--font-noto)", "sans-serif"],
      },
      keyframes: {
        "pulse-safe": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0,212,122,0.4)" },
          "50%": { boxShadow: "0 0 0 16px rgba(0,212,122,0)" },
        },
        "pulse-watch": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(245,158,11,0.5)" },
          "50%": { boxShadow: "0 0 0 20px rgba(245,158,11,0)" },
        },
        "pulse-danger": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(239,68,68,0.6)" },
          "50%": { boxShadow: "0 0 0 24px rgba(239,68,68,0)" },
        },
        "slide-down": {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "fade-up": {
          "0%": { transform: "translateY(12px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        "stripe-scroll": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "radar-ping": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(2.5)", opacity: "0" },
        },
      },
      animation: {
        "pulse-safe": "pulse-safe 2.5s ease-in-out infinite",
        "pulse-watch": "pulse-watch 1.8s ease-in-out infinite",
        "pulse-danger": "pulse-danger 1.2s ease-in-out infinite",
        "slide-down": "slide-down 0.4s ease-out",
        "fade-up": "fade-up 0.5s ease-out both",
        "stripe-scroll": "stripe-scroll 0.8s linear infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "radar-ping": "radar-ping 2s ease-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
