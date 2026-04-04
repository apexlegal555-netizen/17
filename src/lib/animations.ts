import type { Variants, Transition } from "framer-motion";

const easeOut: Transition["ease"] = [0, 0, 0.2, 1];

// Base variants (no reduced motion)
export const fadeIn: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.7, ease: easeOut } 
  },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: easeOut } 
  },
};

export const fadeLeft: Variants = {
  hidden: { opacity: 0, x: 40 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: easeOut } 
  },
};

export const fadeRight: Variants = {
  hidden: { opacity: 0, x: -40 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0.8, ease: easeOut } 
  },
};

export const stagger: Variants = {
  hidden: {},
  show: { 
    transition: { staggerChildren: 0.15 } 
  },
};

// Reduced motion variants - instant transitions
export const fadeInReduced: Variants = {
  hidden: { opacity: 1 },
  show: { 
    opacity: 1, 
    transition: { duration: 0 } 
  },
};

export const fadeUpReduced: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0 } 
  },
};

export const fadeLeftReduced: Variants = {
  hidden: { opacity: 1, x: 0 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0 } 
  },
};

export const fadeRightReduced: Variants = {
  hidden: { opacity: 1, x: 0 },
  show: { 
    opacity: 1, 
    x: 0, 
    transition: { duration: 0 } 
  },
};

export const staggerReduced: Variants = {
  hidden: {},
  show: { 
    transition: { staggerChildren: 0 } 
  },
};

/**
 * Get animation variants based on reduced motion preference
 * @param prefersReducedMotion - Boolean from useReducedMotion hook
 * @returns Object with appropriate variants
 */
export function getAnimationVariants(prefersReducedMotion: boolean) {
  return {
    fadeIn: prefersReducedMotion ? fadeInReduced : fadeIn,
    fadeUp: prefersReducedMotion ? fadeUpReduced : fadeUp,
    fadeLeft: prefersReducedMotion ? fadeLeftReduced : fadeLeft,
    fadeRight: prefersReducedMotion ? fadeRightReduced : fadeRight,
    stagger: prefersReducedMotion ? staggerReduced : stagger,
  };
}
