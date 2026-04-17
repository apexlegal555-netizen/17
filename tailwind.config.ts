import type { Config } from "tailwindcss";
import tailwindcssAnimate from "tailwindcss-animate";
import plugin from "tailwindcss/plugin";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    fontFamily: {
      sans: ['Inter', 'sans-serif'],
    },
    extend: {
      colors: {
        'hero-bg': 'hsl(var(--hero-bg))',
        'section-dark': 'hsl(var(--section-dark))',
        'section-dark-foreground': 'hsl(var(--section-dark-foreground))',
        'orange-light': 'hsl(var(--orange-light))',
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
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
        "fade-in-up": {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "gradient-spin": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        // New 3D keyframes
        "float-3d": {
          "0%, 100%": { transform: "perspective(1000px) translateY(0) rotateX(0deg) rotateY(0deg)" },
          "25%": { transform: "perspective(1000px) translateY(-8px) rotateX(2deg) rotateY(-2deg)" },
          "50%": { transform: "perspective(1000px) translateY(-12px) rotateX(-1deg) rotateY(2deg)" },
          "75%": { transform: "perspective(1000px) translateY(-6px) rotateX(1deg) rotateY(-1deg)" },
        },
        "depth-pulse": {
          "0%, 100%": { transform: "perspective(800px) translateZ(0)" },
          "50%": { transform: "perspective(800px) translateZ(20px)" },
        },
        "shimmer-slide": {
          "0%": { transform: "translateX(-100%) skewX(-15deg)" },
          "100%": { transform: "translateX(200%) skewX(-15deg)" },
        },
        "glow-breathe": {
          "0%, 100%": {
            boxShadow: "0 0 20px hsl(var(--primary) / 0.15), 0 0 40px hsl(var(--primary) / 0.05)",
          },
          "50%": {
            boxShadow: "0 0 40px hsl(var(--primary) / 0.3), 0 0 80px hsl(var(--primary) / 0.1), 0 0 120px hsl(var(--primary) / 0.05)",
          },
        },
        "scale-breathe": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in-up": "fade-in-up 0.6s ease-out forwards",
        "float": "float 3s ease-in-out infinite",
        "gradient-spin": "gradient-spin 4s ease infinite",
        // New animations
        "float-3d": "float-3d 6s ease-in-out infinite",
        "depth-pulse": "depth-pulse 4s ease-in-out infinite",
        "shimmer-slide": "shimmer-slide 3s ease-in-out infinite",
        "glow-breathe": "glow-breathe 4s ease-in-out infinite",
        "scale-breathe": "scale-breathe 5s ease-in-out infinite",
      },
      zIndex: {
        "55": "55",
        "60": "60",
        "9999": "9999",
        "99999": "99999",
      },
      backdropBlur: {
        xs: "2px",
        "3xl": "64px",
      },
      transitionTimingFunction: {
        "spring": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "smooth-out": "cubic-bezier(0, 0, 0.2, 1)",
        "bounce-out": "cubic-bezier(0.34, 1.56, 0.64, 1)",
      },
    },
  },
  plugins: [
    tailwindcssAnimate,
    // 3D Transform Utilities
    plugin(({ addUtilities }) => {
      addUtilities({
        ".perspective-500": { perspective: "500px" },
        ".perspective-800": { perspective: "800px" },
        ".perspective-1000": { perspective: "1000px" },
        ".perspective-1200": { perspective: "1200px" },
        ".perspective-1500": { perspective: "1500px" },
        ".perspective-2000": { perspective: "2000px" },
        ".preserve-3d": { transformStyle: "preserve-3d" },
        ".backface-hidden": { backfaceVisibility: "hidden" },
        ".translate-z-0": { transform: "translateZ(0)" },
        ".translate-z-10": { transform: "translateZ(10px)" },
        ".translate-z-20": { transform: "translateZ(20px)" },
        ".translate-z-40": { transform: "translateZ(40px)" },
        // GPU-accelerated layer promotion
        ".gpu-accelerated": {
          willChange: "transform",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        },
      });
    }),
  ],
} satisfies Config;
