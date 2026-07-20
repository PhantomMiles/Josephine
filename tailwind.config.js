/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Fraunces'", "serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        space: {
          950: "#030014",
          900: "#0b0a1f",
          800: "#13112b",
          700: "#1d1a3d",
        },
        ink: {
          100: "#f1f0f5",
          400: "#9b97ad",
          500: "#7a7690",
        },
        accent: {
          // Outer space violet — replaces teal
          DEFAULT: "#a78bfa",
          dim: "#8b5cf6",
          bright: "#c4b5fd",
        },
      },
      boxShadow: {
        "card-flat": "0 1px 0 rgba(255,255,255,0.06) inset, 0 20px 40px -24px rgba(0,0,0,0.6)",
        "glow-violet": "0 0 20px rgba(167,139,250,0.35)",
      },
      animation: {
        marquee: "marquee 30s linear infinite",
        "fade-up": "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards",
        indeterminate: "indeterminate 1.6s infinite cubic-bezier(0.4,0,0.2,1)",
        shimmer: "shimmer 1.8s infinite linear",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        indeterminate: {
          "0%": { transform: "translateX(-100%) scaleX(0.4)" },
          "50%": { transform: "translateX(20%) scaleX(0.7)" },
          "100%": { transform: "translateX(100%) scaleX(0.4)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
      },
    },
  },
  plugins: [],
};
