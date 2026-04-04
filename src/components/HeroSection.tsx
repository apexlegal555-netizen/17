import heroImage from "@/assets/hero-image.jpg";
import { motion, useSpring } from "framer-motion";
import { useEffect } from "react";
import { fadeIn, stagger } from "@/lib/animations";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { useMagnetic } from "@/hooks/useMagnetic";
import { heroContent } from "@/data/content";
import { Button } from "@/components/ui/button";
import { OptimizedVideo } from "@/components/OptimizedVideo";
import { ArrowRight, CheckCircle2 } from "lucide-react";

/** Map stat color tokens to Tailwind class strings */
const statIconColor: Record<string, string> = {
  primary: "text-primary",
  accent: "text-accent",
  blue: "text-blue-500",
};

const statBgColor: Record<string, string> = {
  primary: "bg-primary/20",
  accent: "bg-accent/20",
  blue: "bg-blue-500/20",
};

/**
 * HeroSection Component
 *
 * A modern, high-conversion hero section featuring a dynamic mesh gradient,
 * floating glassmorphism cards for architectural social proof, and
 * magnetic micro-interactions for an ultra-premium feel.
 */
const HeroSection = () => {
  const { navigateToSection } = useSectionNavigation();
  const { ref, x, y } = useMagnetic(0.35, 120);

  // Use springs for organic-feeling magnetic pull
  const springX = useSpring(0, { stiffness: 150, damping: 15 });
  const springY = useSpring(0, { stiffness: 150, damping: 15 });

  // Keep springs in sync with magnetic hook values — with proper cleanup
  useEffect(() => {
    const unsubX = x.on("change", (latest) => springX.set(latest));
    const unsubY = y.on("change", (latest) => springY.set(latest));
    return () => {
      unsubX();
      unsubY();
    };
  }, [x, y, springX, springY]);

  return (
    <section
      className="relative pt-32 pb-24 overflow-hidden mesh-gradient min-h-[90vh] flex items-center"
      aria-labelledby="hero-heading"
      aria-describedby="hero-desc"
    >
      {/* Visually hidden description for screen readers */}
      <span id="hero-desc" className="sr-only">
        Design, deploy, and optimize production AI with disciplined engineering, resilient data pipelines, and enterprise-grade governance.
      </span>
      {/* Background Decorative Element */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-center"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Left Column: Text Content */}
          <motion.div className="space-y-8 lg:space-y-10" variants={fadeIn}>
            <h1 id="hero-heading" className="fluid-h1 hero-title max-w-2xl text-foreground">
              <span className="relative inline-block">{heroContent.title}</span>{" "}
              <span className="hero-title-accent text-glow mt-2 inline-block whitespace-nowrap animate-gradient-spin sm:mt-0 sm:ml-2">
                {heroContent.titleHighlight}
              </span>
            </h1>

            <p className="fluid-p max-w-xl font-medium leading-relaxed text-muted-foreground/90">
              {heroContent.description}
            </p>

            <motion.div
              className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center"
              style={{ x: springX, y: springY }}
              ref={ref}
            >
              <Button
                size="xl"
                onClick={() => navigateToSection("contact")}
                className="group h-14 rounded-full px-8 text-sm font-black tracking-[0.18em] shadow-2xl shadow-primary/20 transition-all duration-500 hover:shadow-primary/40"
              >
                {heroContent.cta}
                <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-1.5" />
              </Button>

              <Button
                variant="outline"
                size="xl"
                onClick={() => navigateToSection("expertise")}
                className="h-14 rounded-full border-primary/20 bg-background/70 px-8 text-sm font-semibold text-foreground backdrop-blur-sm"
              >
                {heroContent.secondaryCta}
              </Button>
            </motion.div>

            <ul className="grid max-w-2xl gap-3 text-sm text-muted-foreground sm:grid-cols-3" role="list">
              {heroContent.supportingPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-2 backdrop-blur-sm"
                >
                  <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Column: Visual Element & Floating Cards */}
          <motion.div className="relative flex flex-col items-center lg:items-end" variants={fadeIn}>
            <div className="relative h-80 w-full max-w-[500px] md:h-[480px]">
              <div
                className="absolute -inset-12 rounded-full bg-primary/10 blur-3xl animate-pulse"
                aria-hidden="true"
              />

              <div
                className="absolute -inset-10 rounded-full bg-accent/10 opacity-80 blur-[90px]"
                aria-hidden="true"
              />

              <div
                className="border-gradient-animated absolute -inset-8 opacity-70 animate-spin-slow"
                aria-hidden="true"
              />

              <div
                className="hero-orbit hero-orbit-one absolute -inset-5"
                aria-hidden="true"
              >
                <span className="hero-orbit-dot hero-orbit-dot-primary" />
              </div>

              <div
                className="hero-orbit hero-orbit-two absolute -inset-10"
                aria-hidden="true"
              >
                <span className="hero-orbit-dot hero-orbit-dot-accent" />
              </div>

              <div
                className="absolute -inset-4 rounded-full border border-primary/15"
                aria-hidden="true"
              />

              <div
                className="absolute -inset-4 rounded-full border-2 border-dashed border-accent/25 opacity-55 animate-spin-reverse"
                aria-hidden="true"
              />

              <div className="absolute inset-0 z-20 overflow-hidden rounded-full border-4 border-white shadow-2xl dark:border-slate-800">
                <OptimizedVideo
                  mp4Src="/2-4.mp4"
                  poster={heroImage}
                  ariaLabel="ValuStrat AI engineering showcase"
                />
              </div>

              <div className="absolute inset-x-6 bottom-6 z-30 rounded-2xl border border-white/30 bg-background/75 px-4 py-3 backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">End-to-end delivery</p>
                <p className="mt-1 text-sm text-foreground/90">From architecture review to secure MLOps rollout.</p>
              </div>

              {/* Floating Glassmorphism Hero Stats */}
              {heroContent.stats.map((stat, idx) => {
                const Icon = stat.icon;
                const positions = [
                  "left-0 top-6 xl:-left-10",
                  "right-0 top-1/2 -translate-y-1/2 xl:-right-8",
                  "bottom-4 left-8 xl:left-16",
                ];
                const anims = [
                  { y: [0, -10, 0] },
                  { y: [0, 10, 0] },
                  { x: [0, -5, 0] },
                ];

                return (
                  <motion.div
                    key={idx}
                    className={`absolute ${positions[idx]} z-30 hidden max-w-[220px] items-center gap-4 rounded-2xl p-4 md:flex glass-card`}
                    animate={anims[idx]}
                    transition={{
                      duration: 4 + idx,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx,
                    }}
                  >
                    <div className={`${statBgColor[stat.color]} rounded-lg p-2`}>
                      <Icon className={`${statIconColor[stat.color]} h-6 w-6`} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        {stat.label}
                      </div>
                      <div className="text-sm font-bold tracking-tight">
                        {stat.value}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-4 grid w-full gap-3 md:hidden">
              {heroContent.stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="glass-card flex items-center gap-3 rounded-2xl p-4"
                  >
                    <div className={`${statBgColor[stat.color]} rounded-lg p-2`}>
                      <Icon
                        className={`${statIconColor[stat.color]} h-5 w-5`}
                      />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                        {stat.label}
                      </div>
                      <div className="text-sm font-bold tracking-tight">
                        {stat.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none z-10" aria-hidden="true" />
    </section>
  );
};

export default HeroSection;
