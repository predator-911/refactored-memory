import type { Config } from "tailwindcss";

// Design tokens sourced directly from the ORIGIN design system spec (Part 9).
// Never introduce a color, spacing, or radius value outside this file —
// every component should read from these tokens, not arbitrary values.

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        surface: {
          primary: "#0E1117",
          secondary: "rgba(255,255,255,0.04)",
        },
        glass: {
          DEFAULT: "rgba(255,255,255,0.06)",
          border: "rgba(255,255,255,0.12)",
        },
        text: {
          primary: "#FFFFFF",
          secondary: "#B8C0CC",
          muted: "#808B9A",
        },
        divider: "rgba(255,255,255,0.08)",
        accent: {
          blue: "#4F8CFF",
          purple: "#8A5CFF",
          cyan: "#44F0FF",
        },
        state: {
          success: "#29D391",
          warning: "#FFC857",
          error: "#FF5C5C",
        },
      },
      fontFamily: {
        sans: ["var(--font-general-sans)", "Inter", "sans-serif"],
        display: ["var(--font-satoshi)", "Manrope", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      fontSize: {
        hero: ["clamp(3.5rem, 8vw, 7.5rem)", { lineHeight: "1.02", letterSpacing: "-0.02em" }],
        "section-heading": ["3rem", { lineHeight: "1.1", letterSpacing: "-0.01em" }],
        body: ["1.125rem", { lineHeight: "1.6" }],
        caption: ["0.875rem", { lineHeight: "1.4" }],
      },
      spacing: {
        "8": "8px", "16": "16px", "24": "24px", "32": "32px",
        "40": "40px", "48": "48px", "64": "64px", "80": "80px",
        "96": "96px", "128": "128px",
      },
      borderRadius: {
        button: "14px",
        card: "24px",
        panel: "32px",
        container: "40px",
      },
      boxShadow: {
        glow: "0 0 40px rgba(79, 140, 255, 0.15)",
        "glow-purple": "0 0 40px rgba(138, 92, 255, 0.15)",
        bloom: "0 0 80px rgba(68, 240, 255, 0.08)",
      },
      backdropBlur: {
        glass: "20px",
      },
    },
  },
  plugins: [],
};

export default config;
