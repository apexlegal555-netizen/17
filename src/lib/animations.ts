import type { Variants, Transition } from "framer-motion";

const easeOut: Transition["ease"] = [0, 0, 0.2, 1];
const easeSpring: Transition["ease"] = [0.34, 1.56, 0.64, 1];

// ═══════════════════════════════════════════
// Standard Motion Variants
// ═══════════════════════════════════════════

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


// ═══════════════════════════════════════════
// 3D & Depth-Aware Variants (NEW)
// ═══════════════════════════════════════════

/** 3D depth reveal — element appears to rise from a tilted perspective */
export const depthReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    rotateX: 8,
    scale: 0.92,
    filter: "blur(12px)",
  },
  show: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: easeOut,
    },
  },
};

/** 3D flip-in — card flips in from a rotated state */
export const flipIn: Variants = {
  hidden: {
    opacity: 0,
    rotateY: -30,
    scale: 0.85,
    filter: "blur(8px)",
  },
  show: {
    opacity: 1,
    rotateY: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

/** Blur fade — element fades from blurred to sharp */
export const blurFade: Variants = {
  hidden: {
    opacity: 0,
    filter: "blur(20px)",
    scale: 0.95,
  },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    transition: {
      duration: 0.7,
      ease: easeOut,
    },
  },
};

/** Scale pop — element springs into view */
export const scalePop: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.6,
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 18,
    },
  },
};

/** Slide up with blur — combines vertical movement with focus */
export const slideBlurUp: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: easeOut,
    },
  },
};

/** Stagger with more delay for larger grids */
export const staggerWide: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.2 },
  },
};

/** Stagger fast for rapid sequential reveals */
export const staggerFast: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

/** Hover 3D tilt effect for cards */
export const tilt3D = {
  rest: {
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    transition: { duration: 0.4, ease: easeSpring },
  },
  hover: {
    rotateX: -3,
    rotateY: 3,
    scale: 1.02,
    transition: { duration: 0.3, ease: easeSpring },
  },
};

/** Page-level transition (for route animations) */
export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 20,
    filter: "blur(8px)",
  },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.5,
      ease: easeOut,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    filter: "blur(4px)",
    transition: {
      duration: 0.3,
      ease: easeOut,
    },
  },
};


// ═══════════════════════════════════════════
// Reduced Motion Variants
// ═══════════════════════════════════════════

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
    depthReveal: prefersReducedMotion ? fadeInReduced : depthReveal,
    flipIn: prefersReducedMotion ? fadeInReduced : flipIn,
    blurFade: prefersReducedMotion ? fadeInReduced : blurFade,
    scalePop: prefersReducedMotion ? fadeInReduced : scalePop,
    slideBlurUp: prefersReducedMotion ? fadeInReduced : slideBlurUp,
  };
}
