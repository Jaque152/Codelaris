import type { Config } from "tailwindcss";

const rgb = (name: string) => `rgb(var(--${name}-rgb) / <alpha-value>)`;

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui"],
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        bone: { DEFAULT: rgb("bone"), 2: rgb("bone-2") },
        paper: rgb("paper"),
        ink: { DEFAULT: rgb("ink"), 2: rgb("ink-2") },
        forest: { DEFAULT: rgb("forest"), 2: rgb("forest-2") },
        solar: { DEFAULT: rgb("solar"), deep: rgb("solar-deep") },
        phosphor: rgb("phosphor"),
        sand: rgb("sand"),
        stone: rgb("stone"),
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius))",
        sm: "calc(var(--radius))",
      },
      keyframes: {
        blink: {
          "0%, 49%": { opacity: "1" },
          "50%, 100%": { opacity: "0" },
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "sun-rise": {
          from: { transform: "translateY(18%)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
        dot: {
          "0%, 80%, 100%": { opacity: "0.25", transform: "translateY(0)" },
          "40%": { opacity: "1", transform: "translateY(-2px)" },
        },
        draw: {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
        bump: {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.35)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        blink: "blink 1.1s steps(1) infinite",
        marquee: "marquee 38s linear infinite",
        "fade-up": "fade-up 0.9s cubic-bezier(0.2,0.7,0.2,1) both",
        "sun-rise": "sun-rise 1.6s cubic-bezier(0.2,0.7,0.2,1) both",
        "spin-slow": "spin-slow 40s linear infinite",
        dot: "dot 1.2s ease-in-out infinite",
        bump: "bump 0.45s ease-out",
        draw: "draw 0.9s cubic-bezier(0.7,0,0.2,1) both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
