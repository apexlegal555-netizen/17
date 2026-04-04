import { useRef, useEffect, useCallback } from "react";
import { useMotionValue } from "framer-motion";

/**
 * useMagnetic Hook
 * 
 * Creates a magnetic effect where an element gently follows the mouse 
 * within a certain radius. Uses Framer Motion values instead of
 * React state to avoid re-renders on every mouse move.
 * 
 * @param strength - How strongly the element pulls (default: 0.5)
 * @param radius - The activation radius in pixels (default: 100)
 */
export const useMagnetic = (strength = 0.5, radius = 100) => {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!ref.current) return;

    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Center of the element
    const centerX = left + width / 2;
    const centerY = top + height / 2;

    // Distance from mouse to center
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < radius) {
      x.set(dx * strength);
      y.set(dy * strength);
    } else {
      x.set(0);
      y.set(0);
    }
  }, [radius, strength, x, y]);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [handleMouseMove]);

  return {
    ref,
    x,
    y,
  };
};
