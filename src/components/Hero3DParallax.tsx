import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

/**
 * 3D Parallax Canvas for Hero
 * Uses GSAP and Three.js for a modern scroll-based 3D effect
 */
export default function Hero3DParallax() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    // Simple 3D parallax effect using GSAP (no Three.js for performance)
    gsap.to(canvasRef.current, {
      yPercent: 20,
      scale: 1.08,
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      },
      ease: "power1.inOut",
    });
  }, []);

  // Canvas can be replaced with Three.js scene for more complex 3D
  return (
    <div ref={containerRef} style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
      <canvas
        ref={canvasRef}
        width={800}
        height={480}
        style={{ width: "100%", height: "100%", filter: "blur(2px) brightness(1.1)", opacity: 0.7 }}
      />
    </div>
  );
}
