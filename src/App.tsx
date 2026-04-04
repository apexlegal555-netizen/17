import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Suspense, lazy } from "react";
import { useAnalytics } from "@/hooks/useAnalytics";
import { env } from "@/lib/env";
import { siteConfig } from "@/data/site";

const Index = lazy(() => import("./pages/Index.tsx"));
const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const Expertise = lazy(() => import("./pages/Expertise.tsx"));
const Sectors = lazy(() => import("./pages/Sectors.tsx"));
const Services = lazy(() => import("./pages/Services.tsx"));
const Team = lazy(() => import("./pages/Team.tsx"));
const About = lazy(() => import("./pages/About.tsx"));
const Contact = lazy(() => import("./pages/Contact.tsx"));

/**
 * PageLoader
 * Branded full-screen loading state shown during lazy route transitions.
 */
const PageLoader = () => (
  <div
    className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background gap-6"
    role="status"
    aria-label="Loading page"
  >
    <div className="relative flex items-center justify-center">
      <div className="absolute w-24 h-24 rounded-full bg-primary/15 blur-2xl animate-pulse" />
      <img
        src={siteConfig.logoPath}
        alt={`${siteConfig.name} logo`}
        className="relative h-12 w-auto opacity-80 animate-pulse focus-visible:ring-2 focus-visible:ring-primary/70 rounded-full"
      />
    </div>
    <div className="w-48 h-0.5 bg-border rounded-full overflow-hidden">
      <div className="h-full bg-primary rounded-full animate-loading-bar" />
    </div>
    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">
      Loading
    </p>
  </div>
);

const App = () => {
  // Initialize analytics in production
  useAnalytics({
    ga4Id: env.ga4Id,
    plausibleDomain: env.plausibleDomain,
    enableDebug: env.isDev,
  });

  return (
    <ErrorBoundary>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[99999] focus:p-4 focus:bg-background focus:text-foreground focus:top-0 focus:left-0 font-bold">
        Skip to main content
      </a>
      <TooltipProvider>
        <Toaster />
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/expertise" element={<Expertise />} />
              <Route path="/sectors" element={<Sectors />} />
              <Route path="/services" element={<Services />} />
              <Route path="/team" element={<Team />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </ErrorBoundary>
  );
};

export default App;
