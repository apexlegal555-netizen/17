import { motion
 } from "framer-motion";
import { ReactNode } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type RevealVariant = "fade" | "depth" | "blur" | "flip";

interface ScrollRevealProps {
  children: ReactNode;
  /** Controls the wrapper width. Defaults to "100%". */
  width?: "fit-content" | "100%";
  /** Fraction of the element that must be visible to trigger. Defaults to 0.1. */
  amount?: number;
  /** Delay in seconds before the animation starts. Defaults to 0. */
  delay?: number;
  /** Animation variant: "fade" (default), "depth" (3D perspective), "blur", or "flip" */
  variant?: RevealVariant;
}

const variants = {
  fade: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  },
  depth: {
    hidden: {
      opacity: 0,
      y: 60,
      rotateX: 6,
      scale: 0.93,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      scale: 1,
      filter: "blur(0px)",
    },
  },
  blur: {
    hidden: {
      opacity: 0,
      filter: "blur(20px)",
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      scale: 1,
    },
  },
  flip: {
    hidden: {
      opacity: 0,
      rotateY: -20,
      scale: 0.9,
      filter: "blur(6px)",
    },
    visible: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      filter: "blur(0px)",
    },
  },
};

/**
 * ScrollReveal Component
 *
 * Lightweight entrance animation wrapper with multiple reveal styles:
 * - "fade": Classic fade-up (default)
 * - "depth": 3D perspective reveal with blur
 * - "blur": Focus-blur transition
 * - "flip": 3D Y-axis rotation reveal
 *
 * Intentionally avoids `overflow: hidden` so child components
 * with absolute/negative-offset decorative elements are never clipped.
 *
 * Respects `prefers-reduced-motion` — renders children immediately
 * without animation when the user prefers reduced motion.
 */
export const ScrollReveal = ({
  children,
  width = "100%",
  amount = 0.1,
  delay = 0,
  variant = "fade",
}: ScrollRevealProps) => {
  const prefersReducedMotion = useReducedMotion();
  const usesPerspective = variant === "depth" || variant === "flip";

  // Skip animation entirely for reduced motion users
  if (prefersReducedMotion) {
    return (
      <div style={{ position: "relative", width }}>
        {children}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        width,
        perspective: usesPerspective ? "1200px" : undefined,
      }}
    >
      <motion.div
        variants={variants[variant]}
        initial="hidden"
        whileInView="visible"
        transition={{
          duration: variant === "fade" ? 0.6 : 0.9,
          delay,
          ease: [0, 0, 0.2, 1],
        }}
        viewport={{ once: true, amount }}
        style={{
          transformStyle: usesPerspective ? "preserve-3d" : undefined,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
