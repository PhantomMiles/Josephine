/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
        body: ["'Plus Jakarta Sans'", "sans-serif"],
      },
      colors: {
        space: {
          950: "#030014",
          900: "#08071c",
          800: "#0e0c2b",
          700: "#171340",
          600: "#231b56",
        },
        hud: {
          cyan: "#5eead4",
          cyanDim: "#2dd4bf",
          amber: "#fbbf24",
          violet: "#a78bfa",
          red: "#fb7185",
        },
      },
      boxShadow: {
        "neu-flat": "10px 10px 22px #020010, -10px -10px 22px #0f0c33",
        "neu-flat-sm": "5px 5px 12px #020010, -5px -5px 12px #0f0c33",
        "neu-inset": "inset 5px 5px 10px #020010, inset -5px -5px 10px #0f0c33",
        "hud-glow": "0 0 0 1px rgba(94,234,212,0.15), 0 0 24px rgba(94,234,212,0.08)",
      },
      animation: {
        indeterminate: "indeterminate 1.6s infinite cubic-bezier(0.4,0,0.2,1)",
        shimmer: "shimmer 1.8s infinite linear",
        "float-slow": "float 7s ease-in-out infinite",
        "pulse-glow": "pulseGlow 4s ease-in-out infinite",
        "fade-in-up": "fadeInUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "scan-line": "scanLine 3s linear infinite",
        "boot-flicker": "bootFlicker 1.2s steps(2,end) 2",
        "blink-caret": "blinkCaret 1s step-end infinite",
        "ping-slow": "pingSlow 2.4s cubic-bezier(0,0,0.2,1) infinite",
      },
      keyframes: {
        indeterminate: {
          "0%": { transform: "translateX(-100%) scaleX(0.4)" },
          "50%": { transform: "translateX(20%) scaleX(0.7)" },
          "100%": { transform: "translateX(100%) scaleX(0.4)" },
        },
        shimmer: { "100%": { transform: "translateX(100%)" } },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.18", transform: "scale(1)" },
          "50%": { opacity: "0.38", transform: "scale(1.06)" },
        },
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scanLine: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        bootFlicker: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
        blinkCaret: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        pingSlow: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};
