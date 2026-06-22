/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        space: {
          950: "#030014",
          900: "#08071a",
          800: "#0f0c31",
          700: "#1c174d",
        },
        nebula: {
          cyan: "#00f2fe",
          purple: "#7f00ff",
          magenta: "#ff007f"
        }
      },
      boxShadow: {
        'neumorphic-flat': '8px 8px 16px #03010b, -8px -8px 16px #0d0b29',
        'neumorphic-inset': 'inset 4px 4px 8px #03010b, inset -4px -4px 8px #0d0b29',
      },
      animation: {
        'indeterminate': 'indeterminate 1.8s infinite linear',
        'shimmer': 'shimmer 2s infinite linear',
        'float-slow': 'float 6s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 4s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
      keyframes: {
        indeterminate: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-15px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.2', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(1.05)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}