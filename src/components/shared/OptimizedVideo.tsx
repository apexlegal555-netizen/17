import { useEffect, useRef, useState, useCallback } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface OptimizedVideoProps {
  mp4Src: string;
  webmSrc?: string;
  poster: string;
  ariaLabel: string;
}

/**
 * OptimizedVideo Component
 *
 * Features:
 * - WebM/MP4 fallback for optimal browser support
 * - Respects prefers-reduced-motion
 * - Intersection Observer to pause when not visible
 * - Proper loading strategy
 * - Graceful autoplay handling
 */
export function OptimizedVideo({
  mp4Src,
  webmSrc,
  poster,
  ariaLabel,
}: OptimizedVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Intersection Observer - track visibility
  useEffect(() => {
    const video = videoRef.current;
    if (!video || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry?.isIntersecting ?? false);
      },
      { threshold: 0.1 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Control playback based on visibility and reduced motion
  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video) return;

    try {
      await video.play();
    } catch {
      // Autoplay blocked or interrupted — browser will show poster
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    if (isVisible) {
      void playVideo();
    } else {
      video.pause();
    }
  }, [isVisible, prefersReducedMotion, playVideo]);

  // Show static image if reduced motion is preferred
  if (prefersReducedMotion) {
    return (
      <img
        src={poster}
        alt={ariaLabel}
        className="w-full h-full object-cover"
        loading="eager"
      />
    );
  }

  return (
    <video
      ref={videoRef}
      autoPlay
      loop
      muted
      playsInline
      preload="metadata"
      poster={poster}
      aria-label={ariaLabel}
      className="w-full h-full object-cover"
    >
      {webmSrc && <source src={webmSrc} type="video/webm" />}
      <source src={mp4Src} type="video/mp4" />
      <img
        src={poster}
        alt={ariaLabel}
        className="w-full h-full object-cover"
      />
    </video>
  );
}
