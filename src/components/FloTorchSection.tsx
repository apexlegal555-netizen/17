import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Check, ArrowRight, Zap, BarChart3, Layers } from "lucide-react";
import flotorchImage from "@/assets/flotorch-screen.jpg";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { Button } from "@/components/ui/button";

const features = [
  "Seamlessly integrate AI into your business apps and workflows",
  "Empower teams with no-code tools, SDKs, and smart assistants",
  "Deploy and manage models instantly—no workflow disruption",
  "Monitor, trace, and optimize performance in real time",
];

const stats = [
  { icon: Zap, value: "10x", label: "Faster Deployment" },
  { icon: BarChart3, value: "40%", label: "Cost Reduction" },
  { icon: Layers, value: "99.9%", label: "Uptime SLA" },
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
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-20 items-center"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {/* Image Column — floating glass frame */}
          <motion.div className="relative" variants={fadeIn}>
            {/* Outer glow ring */}
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none" aria-hidden="true" />

            <div className="relative glass-card rounded-[2rem] p-3 group">
              <div className="rounded-[1.5rem] overflow-hidden">
                <img
                  src={flotorchImage}
                  alt="FloTorch web app dashboard interface showing AI model management"
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-5 -right-5 glass-card rounded-2xl px-5 py-3 flex items-center gap-3 shadow-2xl">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-black uppercase tracking-widest text-foreground">Live Dashboard</span>
              </div>
            </div>
          </motion.div>

          {/* Content Column */}
          <motion.div className="space-y-8" variants={fadeIn}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase border border-primary/20 backdrop-blur-sm">
              <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
              Platform Spotlight
            </div>

            <h2 id="flotorch-heading" className="text-4xl md:text-5xl font-black tracking-tighter leading-[1.1]">
              Accelerate Your <br />
              <span className="text-primary italic">AI Transformation</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              Deploy, scale, and manage AI-powered workflows with ease.
              Empower your teams, optimize operations, and unlock real-time
              insights — all in one seamless platform.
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
              Request a Demo
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>

            {/* Inline Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/50">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="flex items-center gap-2">
                    <stat.icon className="w-4 h-4 text-primary/60" />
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
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FloTorchSection;
