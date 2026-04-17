import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageLayout } from "@/components/layout/PageLayout";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const NotFound = () => {
  const location = useLocation();
  useSEO(pageMetadata.notFound);

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <PageLayout mainClassName="flex items-center justify-center relative overflow-hidden py-32">
        {/* Ambient background — matches hero section */}
        <div className="absolute inset-0 mesh-gradient" aria-hidden="true" />
        <div
          className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            className="flex flex-col items-center text-center max-w-2xl mx-auto gap-8"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            {/* 404 Display */}
            <motion.div variants={fadeIn} className="relative">
              <span
                className="text-[180px] md:text-[240px] font-black leading-none tracking-tighter select-none"
                style={{
                  WebkitTextStroke: "2px hsl(var(--border))",
                  color: "transparent",
                }}
                aria-hidden="true"
              >
                404
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[180px] md:text-[240px] font-black leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-primary/30 to-transparent select-none">
                  404
                </span>
              </div>
            </motion.div>

            {/* Badge */}
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest -mt-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Page Not Found
            </motion.div>

            {/* Copy */}
            <motion.div variants={fadeIn} className="space-y-4">
              <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-foreground">
                This route doesn't{" "}
                <span className="text-primary italic">exist</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md mx-auto">
                The page at{" "}
                <code className="text-sm font-mono bg-muted px-2 py-0.5 rounded-md text-foreground">
                  {location.pathname}
                </code>{" "}
                couldn't be found. It may have moved or been removed.
              </p>
            </motion.div>

            {/* CTAs */}
            <motion.div
              variants={fadeIn}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button
                asChild
                size="lg"
                className="rounded-full h-14 px-10 font-bold text-base shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all gap-2 group"
              >
                <Link to="/">
                  <Home className="w-4 h-4" />
                  Back to Home
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="rounded-full h-14 px-10 font-bold text-base gap-2 group"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Go Back
              </Button>
            </motion.div>
          </motion.div>
        </div>
    </PageLayout>
  );
};

export default NotFound;
