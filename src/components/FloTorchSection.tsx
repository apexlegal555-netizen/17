import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Check, ArrowRight, Zap, BarChart3, Layers } from "lucide-react";
import flotorchImage from "@/assets/flotorch-screen.jpg";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Button } from "@/components/ui/button";

const features = [
  "We offer specialized legal services across 30+ sectors with tailored solutions for every industry need.",
  "From compliance and contracts to litigation, policy advisory, and sector-specific transactions, we deliver end-to-end legal support.",
  "Whether it is Agriculture & Cooperation, Defence, Energy & Power, Healthcare, Finance & Banking, Environment, IT & Communications, or any other sector, we bring deep domain expertise.",
  "Do not see your specific requirement listed? Share your needs with us and we will craft a customized legal solution that fits perfectly.",
];

const stats = [
  { icon: Zap, value: "30+", label: "Service Categories" },
  { icon: BarChart3, value: "500+", label: "Projects Completed" },
  { icon: Layers, value: "98%", label: "Client Satisfaction" },
];

/**
 * FloTorchSection
 *
 * Premium product showcase with a floating glassmorphism image frame,
 * ambient glow effects, and staggered scroll-triggered animations.
 */
const FloTorchSection = () => {
  const scrollToSection = useSmoothScroll();

  return (
    <section className="relative py-32 overflow-hidden" id="flotorch" aria-labelledby="flotorch-heading">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-125 h-125 bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-100 h-100 bg-accent/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="grid lg:grid-cols-3 gap-10 xl:gap-14 items-start"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div className="lg:col-span-2" variants={fadeIn}>
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              {/* Image Column — floating glass frame */}
              <div className="relative">
                {/* Outer glow ring */}
                <div className="absolute -inset-4 bg-linear-to-br from-primary/10 via-transparent to-accent/10 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none" aria-hidden="true" />

                <div className="relative glass-card rounded-4xl p-3 group">
                  <div className="rounded-3xl overflow-hidden">
                    <img
                      src={flotorchImage}
                      alt="ValuStrat legal services portfolio overview"
                      loading="lazy"
                      className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Floating badge */}
                  <div className="absolute -bottom-5 -right-5 glass-card rounded-2xl px-5 py-3 flex items-center gap-3 shadow-2xl">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest text-foreground">Full-Spectrum Support</span>
                  </div>
                </div>
              </div>

              {/* Content Column */}
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase border border-primary/20 backdrop-blur-sm">
                  <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
                  Our Services
                </div>

                <h2 id="flotorch-heading" className="text-4xl md:text-5xl font-black tracking-tighter leading-[1.1]">
                  Comprehensive <br />
                  <span className="text-primary italic">Service Portfolio</span>
                </h2>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                  We offer specialized legal services across 30+ sectors, delivering in-depth expertise and tailored solutions for every industry need. From regulatory compliance and contract drafting to litigation, policy advisory, and sector-specific transactions, our comprehensive portfolio ensures complete legal support.
                </p>

                <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
                  With 30+ service categories, 500+ successfully completed projects, and 98% client satisfaction, we bring proven excellence to every engagement.
                </p>

                {/* Feature checklist */}
                <ul className="space-y-4">
                  {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4 group/item">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center mt-0.5 shrink-0 group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300">
                        <Check className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                      </div>
                      <span className="text-sm font-medium text-foreground/80 group-hover/item:text-foreground transition-colors leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  onClick={() => scrollToSection("contact")}
                  className="rounded-full h-14 px-10 font-bold text-base group"
                >
                  Share Your Needs
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                {/* Inline Stats */}
                <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
                  {stats.map((stat) => (
                    <div key={stat.label} className="space-y-1">
                      <div className="flex items-center gap-2">
                        {/* Icon removed */}
                        <span className="text-2xl font-black text-foreground tracking-tighter">
                          {stat.value}
                        </span>
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* ...existing code... */}
        </motion.div>
      </div>
    </section>
  );
};

export default FloTorchSection;
