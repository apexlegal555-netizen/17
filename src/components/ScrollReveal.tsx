import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /** Controls the wrapper width. Defaults to "100%". */
  width?: "fit-content" | "100%";
  /** Fraction of the element that must be visible to trigger. Defaults to 0.1. */
  amount?: number;
  /** Delay in seconds before the animation starts. Defaults to 0. */
  delay?: number;
}

/**
 * ScrollReveal Component
 *
 * Lightweight entrance animation wrapper for page sections.
 * Intentionally avoids `overflow: hidden` so child components
 * with absolute/negative-offset decorative elements are never clipped.
 *
 * Uses a subtle y-offset (20px) to avoid conflicting with the
 * more pronounced entrance animations already present in child sections.
 */
export const ScrollReveal = ({
  children,
  width = "100%",
  amount = 0.1,
  delay = 0,
}: ScrollRevealProps) => {
  return (
    <div style={{ position: "relative", width }}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        whileInView="visible"
        transition={{ duration: 0.6, delay, ease: [0, 0, 0.2, 1] }}
        viewport={{ once: true, amount }}
      >
        {children}
      </motion.div>
    </div>
  );
};
