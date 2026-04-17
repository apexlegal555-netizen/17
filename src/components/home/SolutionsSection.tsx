import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Check, ArrowRight, Zap, BarChart3, Layers } from "lucide-react";
import solutionsImage from "@/assets/solutions-showcase.jpg";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Button } from "@/components/ui/button";

const features = [
  "We offer specialized legal services across 30+ service categories with tailored solutions for every industry need.",
  "From compliance and contracts to litigation, policy advisory, and industry-specific transactions, we deliver end-to-end legal support.",
  "Whether it is Agriculture & Cooperation, Defence, Energy & Power, Healthcare, Finance & Banking, Environment, IT & Communications, or any other domain, we bring deep domain expertise.",
  "Do not see your specific requirement listed? Share your needs with us and we will craft a customized legal solution that fits perfectly.",
];

const stats = [
  { icon: Zap, value: "30+", label: "Service Categories" },
  { icon: BarChart3, value: "500+", label: "Projects Completed" },
  { icon: Layers, value: "98%", label: "Client Satisfaction" },
];

/**
 * SolutionsSection
 *
 * Premium product showcase with a floating glassmorphism image frame,
 * ambient glow effects, and staggered scroll-triggered animations.
 */
const SolutionsSection = () => {
  const scrollToSection = useSmoothScroll();

  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden" id="services" role="region" aria-labelledby="services-heading">
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/4 w-125 h-125 bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-100 h-100 bg-accent/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Image Column — floating glass frame */}
          <motion.div className="relative order-2 lg:order-1" variants={fadeIn}>
            {/* Outer glow ring */}
            <div 
              className="absolute -inset-4 bg-linear-to-br from-primary/20 via-transparent to-accent/20 rounded-[3rem] blur-3xl opacity-60 pointer-events-none" 
              aria-hidden="true" 
            />

            <div className="relative bg-white/5 border border-white/10 dark:bg-slate-900/40 dark:border-slate-800 backdrop-blur-2xl rounded-[2.5rem] p-3 md:p-4 shadow-2xl group">
              <div className="absolute inset-0 bg-linear-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2.5rem] pointer-events-none" />
              
              <div className="rounded-[2rem] overflow-hidden relative">
                <div className="absolute inset-0 bg-primary/10 mix-blend-overlay z-10 opacity-40 group-hover:opacity-0 transition-opacity duration-700" />
                <img
                  src={solutionsImage}
                  alt="ValuStrat legal services portfolio overview"
                  width="1920"
                  height="1280"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover transform transition-transform duration-1000 group-hover:scale-[1.03] group-hover:rotate-1"
                />
              </div>

              {/* Floating badge */}
              <motion.div 
                className="absolute -bottom-6 -right-4 lg:-bottom-8 lg:-right-8 bg-background/95 backdrop-blur-xl border border-border shadow-2xl rounded-2xl p-4 lg:p-5 flex items-center gap-4 z-20"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-pulse" />
                </div>
                <div>
                  <div className="text-[10px] lg:text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Status</div>
                  <div className="font-bold text-sm lg:text-base text-foreground leading-none">Full-Spectrum Support</div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div className="space-y-10 min-w-0 order-1 lg:order-2" variants={fadeIn}>
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase border border-primary/20 backdrop-blur-sm shadow-sm group">
                <span className="w-2 h-2 bg-primary rounded-full relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Our Services
              </div>

              <h2 id="services-heading" className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[1.1]">
                Comprehensive <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-accent italic">
                  Service Portfolio
                </span>
              </h2>

              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                We offer specialized legal services across 30+ service categories, delivering in-depth expertise and tailored solutions for every industry need. From regulatory compliance to litigation and policy advisory, our comprehensive portfolio ensures complete legal support.
              </p>
            </div>

            {/* Feature checklist */}
            <ul className="space-y-5">
              {features.map((feature, i) => (
                <motion.li 
                  key={i} 
                  className="flex items-start gap-4 group/item"
                  variants={fadeIn}
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mt-0.5 shrink-0 group-hover/item:bg-primary group-hover/item:text-white transition-all duration-300 shadow-sm">
                    <Check className="w-4 h-4 text-primary group-hover/item:text-white transition-colors" />
                  </div>
                  <span className="text-base font-medium text-foreground/80 group-hover/item:text-foreground transition-colors leading-relaxed">
                    {feature}
                  </span>
                </motion.li>
              ))}
            </ul>

            {/* Interactive Stats & CTA Row */}
            <div className="pt-8 border-t border-border/50">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 mb-10">
                {stats.map((stat) => (
                  <motion.div 
                    key={stat.label} 
                    className="space-y-2 group cursor-default"
                    whileHover={{ y: -2 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <stat.icon className="w-5 h-5 text-primary/50 group-hover:text-primary transition-colors" />
                    </div>
                    <span className="text-3xl font-black text-foreground tracking-tighter block group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-linear-to-r group-hover:from-primary group-hover:to-accent transition-all duration-300">
                      {stat.value}
                    </span>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground group-hover:text-foreground/80 transition-colors">
                      {stat.label}
                    </p>
                  </motion.div>
                ))}
              </div>

              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full sm:w-auto rounded-full h-14 px-10 font-bold text-base group bg-primary hover:bg-primary/95 text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                Share Your Needs
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SolutionsSection;
