/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: ["class"],

  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1rem", sm: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },

    extend: {
      /* -------------------- Colors (light theme) -------------------- */
      colors: {
        base: "#ffffff",          // page background
        muted: "#f5f7fb",         // soft section bg
        ink: "#0b0f19",           // primary text (headings)
        subtle: "#4b5563",        // secondary text

        brand: {
          start: "#7c3aed",       // violet
          end:   "#22d3ee",       // cyan
        },

        // keep a few dark tokens in case you need them
        card: "#ffffff",

        // optional neon accents (not primary theme, but handy)
        "neon-pink": "#FF3C78",
        "neon-cyan": "#00FFE0",
        text: {
          primary: "#0b0f19",
          secondary: "#6b7280",
        },
      },

      /* -------------------- Fonts -------------------- */
      fontFamily: {
        sans: ["Inter", "system-ui", "ui-sans-serif", "Segoe UI", "Roboto"],
        heading: ["Plus Jakarta Sans", "Inter", "system-ui", "ui-sans-serif"],
      },

      /* -------------------- Shadows -------------------- */
      boxShadow: {
        card: "0 6px 24px rgba(2, 6, 23, 0.08)",
        hover: "0 12px 32px rgba(2, 6, 23, 0.14)",
        soft:  "0 8px 24px rgba(2, 6, 23, 0.10)",
        neonPink: "0 0 25px rgba(255, 60, 120, 0.45)",
        neonCyan: "0 0 30px rgba(0, 255, 224, 0.35)",
      },
      dropShadow: {
        glowViolet: "0 0 10px rgba(124, 58, 237, 0.45)",
      },

      /* -------------------- Background helpers -------------------- */
      backgroundImage: {
        // light, subtle brand washes (used behind Hero)
        "brand-radial":
          "radial-gradient(1200px 600px at 10% 20%, rgba(124,58,237,0.10), transparent 60%), radial-gradient(1000px 500px at 90% 70%, rgba(34,211,238,0.10), transparent 60%)",
        // (kept for dark mode if you ever switch back)
        "hero-vignette":
          "radial-gradient(ellipse at center, rgba(0,0,0,0) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.75) 100%)",
        "neon-gradient":
          "linear-gradient(to bottom right, #FF3C78, #00FFE0)",
      },

      /* -------------------- Motion & Easing -------------------- */
      transitionTimingFunction: {
        "bounce-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      transitionDuration: {
        350: "350ms",
      },

      /* -------------------- Radius -------------------- */
      borderRadius: {
        xl: "14px",
        "2xl": "20px",
      },

      /* -------------------- Keyframes & Animations -------------------- */
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-6px)" },
        },
        "pulse-glow": {
          "0%, 100%": { boxShadow: "0 0 12px rgba(124, 58, 237, 0.35)" },
          "50%":      { boxShadow: "0 0 24px rgba(124, 58, 237, 0.6)" },
        },
        marquee: {
          "0%":   { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        tilt: {
          "0%":   { transform: "rotate(-1deg)" },
          "50%":  { transform: "rotate(1deg)" },
          "100%": { transform: "rotate(-1deg)" },
        },
        "fade-in-up": {
          "0%":   { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        // animated gradient for hero headline
        "gradient-x": {
          "0%,100%": { backgroundPosition: "0% center" },
          "50%":     { backgroundPosition: "100% center" },
        },
        // ripple used for click effect
        ripple: {
          "0%":   { transform: "scale(0)", opacity: "0.4" },
          "100%": { transform: "scale(1)", opacity: "0" },
        },
        // subtle spotlight pulse (if needed)
        "spotlight-pulse": {
          "0%,100%": { opacity: "0.9" },
          "50%":     { opacity: "1" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        "pulse-glow": "pulse-glow 2.5s ease-in-out infinite",
        marquee: "marquee 20s linear infinite",
        tilt: "tilt 6s ease-in-out infinite",
        "fade-in-up": "fade-in-up 0.45s ease forwards",
        "gradient-x": "gradient-x 6s ease infinite",
        ripple: "ripple 900ms ease-out",
        "spotlight-pulse": "spotlight-pulse 4s ease-in-out infinite",
      },
    },
  },

  plugins: [],
};
