import { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Hero3DParallax — Interactive WebGL Particle Field
 *
 * A GPU-accelerated 3D scene featuring:
 * - Floating geometric particles (icosahedrons, octahedrons, tetrahedrons)
 * - Organic aurora glow bands
 * - Mouse-reactive parallax depth
 * - Scroll-driven camera drift
 * - Smooth 60fps animation with RAF cleanup
 *
 * Uses Three.js for rendering. Falls back gracefully
 * if WebGL is unavailable.
 */
export default function Hero3DParallax() {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const frameIdRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || prefersReducedMotion) return;

    // Check WebGL availability
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!gl) return;

    // ─── Scene Setup ───
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 30;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ─── Particles ───
    const particleCount = 120;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    const primaryColor = new THREE.Color("hsl(223, 51%, 18%)");
    const accentColor = new THREE.Color("hsl(21, 84%, 53%)");
    const blueColor = new THREE.Color("hsl(210, 70%, 50%)");

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const colorChoice = Math.random();
      const color =
        colorChoice < 0.33
          ? primaryColor
          : colorChoice < 0.66
            ? accentColor
            : blueColor;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      sizes[i] = Math.random() * 3 + 1;
    }

    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    particleGeo.setAttribute("size", new THREE.BufferAttribute(sizes, 1));

    const particleMat = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ─── Floating Geometric Shapes ───
    const shapes: THREE.Mesh[] = [];
    const geometries = [
      new THREE.IcosahedronGeometry(0.6, 0),
      new THREE.OctahedronGeometry(0.5, 0),
      new THREE.TetrahedronGeometry(0.5, 0),
      new THREE.DodecahedronGeometry(0.4, 0),
    ];

    for (let i = 0; i < 15; i++) {
      const geo = geometries[Math.floor(Math.random() * geometries.length)];
      const mat = new THREE.MeshBasicMaterial({
        color: Math.random() > 0.5 ? primaryColor : accentColor,
        wireframe: true,
        transparent: true,
        opacity: 0.12 + Math.random() * 0.15,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 50,
        (Math.random() - 0.5) * 30
      );
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );
      mesh.userData = {
        rotSpeed: {
          x: (Math.random() - 0.5) * 0.01,
          y: (Math.random() - 0.5) * 0.01,
          z: (Math.random() - 0.5) * 0.01,
        },
        floatSpeed: 0.3 + Math.random() * 0.5,
        floatOffset: Math.random() * Math.PI * 2,
        originalY: mesh.position.y,
      };
      shapes.push(mesh);
      scene.add(mesh);
    }

    // ─── Aurora Glow Lines ───
    const auroraGroup = new THREE.Group();
    for (let a = 0; a < 3; a++) {
      const curve = new THREE.CatmullRomCurve3(
        Array.from({ length: 8 }, (_, i) => {
          return new THREE.Vector3(
            ((i / 7) - 0.5) * 80,
            (Math.sin((i / 7) * Math.PI * 2 + a * 1.5) * 8) + (a - 1) * 6,
            -15 + a * 3
          );
        })
      );
      const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.08 + a * 0.04, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: a === 0 ? primaryColor : a === 1 ? accentColor : blueColor,
        transparent: true,
        opacity: 0.08 + a * 0.03,
        blending: THREE.AdditiveBlending,
      });
      const tube = new THREE.Mesh(tubeGeo, tubeMat);
      auroraGroup.add(tube);
    }
    scene.add(auroraGroup);

    // ─── Connection Lines (pre-allocated to avoid per-frame allocations) ───
    const linesMat = new THREE.LineBasicMaterial({
      color: primaryColor,
      transparent: true,
      opacity: 0.04,
      blending: THREE.AdditiveBlending,
    });

    // Pre-allocate geometry for connection lines — max possible connections = n*(n-1)/2
    const maxConnections = (shapes.length * (shapes.length - 1)) / 2;
    const linePositionBuffer = new Float32Array(maxConnections * 6); // 2 vertices × 3 components
    const lineGeo = new THREE.BufferGeometry();
    const linePosAttr = new THREE.BufferAttribute(linePositionBuffer, 3);
    linePosAttr.setUsage(THREE.DynamicDrawUsage);
    lineGeo.setAttribute("position", linePosAttr);
    const connectionLines = new THREE.LineSegments(lineGeo, linesMat);
    scene.add(connectionLines);

    // ─── Animation Loop ───
    const clock = new THREE.Clock();

    const animate = () => {
      frameIdRef.current = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      const mouse = mouseRef.current;

      // Camera parallax from mouse
      camera.position.x += (mouse.x * 3 - camera.position.x) * 0.02;
      camera.position.y += (mouse.y * 2 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      // Scroll-driven Z drift
      const scrollFactor = window.scrollY * 0.003;
      camera.position.z = 30 + scrollFactor * 2;

      // Rotate particles
      particles.rotation.y = elapsed * 0.03;
      particles.rotation.x = Math.sin(elapsed * 0.1) * 0.05;

      // Animate particle positions (wave)
      const posArr = particleGeo.attributes.position.array as Float32Array;
      for (let i = 0; i < particleCount; i++) {
        const ix = i * 3;
        posArr[ix + 1] +=
          Math.sin(elapsed * 0.4 + posArr[ix] * 0.1) * 0.005;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Animate shapes
      for (const shape of shapes) {
        const ud = shape.userData;
        shape.rotation.x += ud.rotSpeed.x;
        shape.rotation.y += ud.rotSpeed.y;
        shape.rotation.z += ud.rotSpeed.z;
        shape.position.y =
          ud.originalY +
          Math.sin(elapsed * ud.floatSpeed + ud.floatOffset) * 1.5;
      }

      // Aurora wave
      auroraGroup.rotation.z = Math.sin(elapsed * 0.15) * 0.03;
      auroraGroup.position.y = Math.sin(elapsed * 0.2) * 2;

      // Update connection lines in-place (no allocations)
      let vertexIndex = 0;
      for (let i = 0; i < shapes.length; i++) {
        for (let j = i + 1; j < shapes.length; j++) {
          const dist = shapes[i].position.distanceTo(shapes[j].position);
          if (dist < 18) {
            linePositionBuffer[vertexIndex++] = shapes[i].position.x;
            linePositionBuffer[vertexIndex++] = shapes[i].position.y;
            linePositionBuffer[vertexIndex++] = shapes[i].position.z;
            linePositionBuffer[vertexIndex++] = shapes[j].position.x;
            linePositionBuffer[vertexIndex++] = shapes[j].position.y;
            linePositionBuffer[vertexIndex++] = shapes[j].position.z;
          }
        }
      }
      // Zero out remaining buffer space so stale lines aren't drawn
      linePositionBuffer.fill(0, vertexIndex);
      linePosAttr.needsUpdate = true;
      lineGeo.setDrawRange(0, vertexIndex / 3);

      renderer.render(scene, camera);
    };

    animate();

    // ─── Resize Handler ───
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    // ─── Cleanup ───
    return () => {
      cancelAnimationFrame(frameIdRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      renderer.dispose();
      if (container && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      // Dispose geometries and materials
      particleGeo.dispose();
      particleMat.dispose();
      lineGeo.dispose();
      linesMat.dispose();
      geometries.forEach((g) => g.dispose());
      shapes.forEach((s) => {
        (s.material as THREE.Material).dispose();
        s.geometry.dispose();
      });
    };
  }, [handleMouseMove, prefersReducedMotion]);

  // Don't render the WebGL canvas for motion-sensitive users
  if (prefersReducedMotion) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        opacity: 0.7,
        mixBlendMode: "screen",
      }}
      aria-hidden="true"
    />
  );
}
