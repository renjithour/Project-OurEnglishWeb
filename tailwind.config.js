/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
        secondary: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          '"Helvetica Neue"',
          "Arial",
          "sans-serif",
        ],
        arabic: ["'Cairo'", "'Droid Arabic Kufi'", "sans-serif"],
      },
      spacing: {
        "safe-top": "max(0.5rem, env(safe-area-inset-top))",
        "safe-bottom": "max(0.5rem, env(safe-area-inset-bottom))",
        "safe-left": "max(0.5rem, env(safe-area-inset-left))",
        "safe-right": "max(0.5rem, env(safe-area-inset-right))",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
