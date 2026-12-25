import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Deep navy — headers, hero, dark surfaces (from the Optexia logo)
        navy: {
          950: "#081326",
          900: "#0C1D37",
          800: "#13294B",
          700: "#1D3A66",
          600: "#284E85",
          500: "#3463A4",
        },
        // Teal — secondary brand accent
        teal: {
          600: "#0F8A7E",
          500: "#159A8C",
          400: "#1CB3A2",
          300: "#55CBBD",
        },
        // Green — primary CTA / highlight pop
        brand: {
          600: "#6CA62F",
          500: "#80BC42",
          400: "#93CC58",
          300: "#AEDC7E",
        },
        // Neutral content system (cool, navy-tinted)
        paper: {
          DEFAULT: "#F4F6FA",
          muted: "#E9EEF4",
          soft: "#FBFCFE",
        },
        ink: {
          DEFAULT: "#0C1A2E",
          soft: "#243449",
          muted: "#51617A",
        },
        line: "#D8E0EA",
      },
      fontFamily: {
        display: ["var(--font-display)", "Libre Franklin", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        logo: ["var(--font-logo)", "Poppins", "system-ui", "sans-serif"],
      },
      maxWidth: {
        shell: "1280px",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "menu-in": {
          "0%": { opacity: "0", transform: "translateY(-6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) both",
        "menu-in": "menu-in 0.18s cubic-bezier(0.16, 1, 0.3, 1) both",
        float: "float 7s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
