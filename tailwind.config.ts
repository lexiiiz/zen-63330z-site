import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // brand palette (tweak freely)
        ink: {
          DEFAULT: "#0B1220",
          2: "#101A2E",
          3: "#16233E"
        },
        baby: {
          DEFAULT: "#BFE3FF",
          2: "#8CC8FF",
          3: "#5AAFFF"
        },
        mint: {
          DEFAULT: "#A7F3D0",
          2: "#6EE7B7",
          3: "#34D399"
        },
        cloud: {
          DEFAULT: "#FFFFFF",
          2: "#F6FAFF",
          3: "#EAF3FF"
        }
      },
      boxShadow: {
        // Slightly thinner stroke than before (still pixel-ish)
        pixel: "0 0 0 1px rgba(148,163,184,0.55), 0 8px 22px rgba(11,18,32,0.05)",
        pixelSoft: "0 0 0 1px rgba(148,163,184,0.38), 0 4px 14px rgba(11,18,32,0.04)",
        glowBlue: "0 0 0 2px rgba(90,175,255,0.7), 0 0 28px rgba(90,175,255,0.25)",
        glowMint: "0 0 0 2px rgba(52,211,153,0.7), 0 0 28px rgba(52,211,153,0.25)"
      },
      borderRadius: {
        pixel: "14px"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "100% 50%" }
        },
        scan: {
          "0%": { transform: "translateY(-120%)" },
          "100%": { transform: "translateY(120%)" }
        },
        pop: {
          "0%": { transform: "scale(0.98)", opacity: "0.0" },
          "100%": { transform: "scale(1)", opacity: "1" }
        }
      },
      animation: {
        floaty: "floaty 3.2s ease-in-out infinite",
        shimmer: "shimmer 6s ease-in-out infinite",
        scan: "scan 3.5s linear infinite",
        pop: "pop 420ms ease-out"
      }
    }
  },
  plugins: []
};

export default config;
