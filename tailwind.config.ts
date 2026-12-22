import type { Config } from "tailwindcss"

// Tailwind reads the Studio tokens from src/app/tokens.css, so a colour or
// font changes in one place. `.container` comes from Hallmark's base rules
// (gutter tokens), so Tailwind's own container plugin is switched off.
const config = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  corePlugins: {
    container: false,
  },
  theme: {
    screens: {
      sm : "640px",
      md : "768px",
      lg : "960px",
      xl : "1200px",
    },
    extend: {
      colors: {
        paper: {
          DEFAULT: "var(--color-paper)",
          2: "var(--color-paper-2)",
          3: "var(--color-paper-3)",
          hi: "var(--color-paper-hi)",
        },
        ink: {
          DEFAULT: "var(--color-ink)",
          2: "var(--color-ink-2)",
        },
        muted: "var(--color-muted)",
        rule: "var(--color-rule)",
        accent: {
          DEFAULT: "var(--color-accent)",
          ink: "var(--color-accent-ink)",
        },
        focus: "var(--color-focus)",
        error: "var(--color-error)",
        success: "var(--color-success)",
      },
      fontFamily: {
        display: "var(--font-display)",
        body: "var(--font-body)",
      },
      fontSize: {
        "display": "var(--text-display)",
        "display-s": "var(--text-display-s)",
        "section": "var(--text-section)",
        "title": "var(--text-title)",
        "lead": "var(--text-lead)",
      },
      borderRadius: {
        card: "var(--radius-card)",
      },
      boxShadow: {
        sheet: "var(--shadow-sheet)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        in: "var(--ease-in)",
        "in-out": "var(--ease-in-out)",
      },
      transitionDuration: {
        micro: "120ms",
        short: "220ms",
        long: "420ms",
      },
      maxWidth: {
        container: "var(--container)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config

export default config
