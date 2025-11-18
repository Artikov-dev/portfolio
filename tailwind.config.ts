import type { Config } from "tailwindcss";

// Try to load optional packages (shadcn preset and tailwindcss-animate).
// If they're not installed, fall back to empty arrays so the config still loads.
let presets: unknown[] = [];
let plugins: unknown[] = [];

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { shadcnPreset } = require("shadcn/ui");
  if (typeof shadcnPreset === "function") {
    // call the preset factory
    presets = [shadcnPreset()];
  }
} catch (err) {
  // shadcn preset not installed — ignore
}

try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const animate = require("tailwindcss-animate");
  if (animate) plugins = [animate];
} catch (err) {
  // plugin not installed — ignore
}

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#eff6ff",
          100: "#dbeafe",
          200: "#bfdbfe",
          300: "#93c5fd",
          400: "#60a5fa",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
          800: "#1e40af",
          900: "#1e3a8a",
        },
        gray: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease-out",
        blob: "blob 7s infinite",
        float: "float 6s ease-in-out infinite",
        gradient: "gradient 3s ease infinite",
        "spin-slow": "spin 20s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blob: {
          "0%": { transform: "translate(0px,0px) scale(1)" },
          "33%": { transform: "translate(30px,-50px) scale(1.1)" },
          "66%": { transform: "translate(-20px,20px) scale(0.9)" },
          "100%": { transform: "translate(0px,0px) scale(1)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        gradient: {
          "0%,100%": { "background-size": "200% 200%", "background-position": "left center" },
          "50%": { "background-size": "200% 200%", "background-position": "right center" },
        },
      },
    },
  },

};

export default config;
