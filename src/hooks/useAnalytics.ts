import { useEffect } from "react";

interface AnalyticsConfig {
  ga4Id?: string;
  plausibleDomain?: string;
  enableDebug?: boolean;
}

/**
 * Initialize Google Analytics 4 and return a cleanup function.
 */
function initGA4(ga4Id: string, debug = false): () => void {
  if (typeof window === "undefined") return () => {};

  // Prevent duplicate script injection
  const existingScript = document.querySelector(
    `script[src="https://www.googletagmanager.com/gtag/js?id=${ga4Id}"]`
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${ga4Id}`;
    document.head.appendChild(script);
  }

  // Initialize dataLayer
  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer.push(args);
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).gtag = gtag;
  gtag("js", new Date());
  gtag("config", ga4Id, { debug_mode: debug });

  // Cleanup: remove gtag reference (script remains for performance)
  return () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    delete (window as any).gtag;
  };
}

/**
 * Initialize Plausible Analytics and return a cleanup function.
 */
function initPlausible(domain: string): () => void {
  if (typeof window === "undefined") return () => {};

  // Prevent duplicate script injection
  const existingScript = document.querySelector(
    'script[src="https://plausible.io/js/script.js"]'
  );
  if (!existingScript) {
    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = domain;
    script.src = "https://plausible.io/js/script.js";
    document.head.appendChild(script);
  }

  // Cleanup: no-op since script remains loaded
  return () => {};
}

/**
 * useAnalytics Hook
 *
 * Initializes analytics providers based on environment configuration.
 * Scripts are injected once and deduplicated across re-renders.
 */
export function useAnalytics(config: AnalyticsConfig) {
  useEffect(() => {
    const cleanups: (() => void)[] = [];

    if (config.ga4Id) {
      cleanups.push(initGA4(config.ga4Id, config.enableDebug));
    }
    if (config.plausibleDomain) {
      cleanups.push(initPlausible(config.plausibleDomain));
    }

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [config.ga4Id, config.plausibleDomain, config.enableDebug]);
}

/**
 * Track custom events across all configured analytics providers.
 */
export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  // Google Analytics
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const gtag = (window as any).gtag;
  if (gtag) {
    gtag("event", eventName, params);
  }

  // Plausible
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const plausible = (window as any).plausible;
  if (plausible) {
    plausible(eventName, { props: params });
  }
}

// TypeScript declarations for global window
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: Record<string, unknown> }) => void;
  }
}
