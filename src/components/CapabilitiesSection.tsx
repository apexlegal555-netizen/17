import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { Button } from "@/components/ui/button";
import { capabilitiesData } from "@/data/content";

/**
 * CapabilityCard Component
 * 
 * Features a 3D tilt interaction, magnetic hovering, 
 * and multi-layered glass iconography for a premium feel.
 */
const CapabilityCard = ({ 
  cap,
  onMouseEnter,
  onMouseLeave
}: { 
  cap: typeof capabilitiesData[0];
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 20 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXPos = e.clientX - rect.left;
    const mouseYPos = e.clientY - rect.top;
    x.set(mouseXPos / width - 0.5);
    y.set(mouseYPos / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className="perspective-1000 h-full"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        handleMouseLeave();
        onMouseLeave();
      }}
      onMouseEnter={onMouseEnter}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
    >
      <motion.div
        className="relative h-full overflow-hidden border border-border/50 rounded-2xl p-8 group transition-all duration-500 hover:border-[#f07a1f]/50 bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-[#f07a1f]/15"
        variants={fadeIn}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-8">
            <span className="relative inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-[#f07a1f]/10 group-hover:bg-[#f07a1f]/20 transition-all duration-500">
              <span className="text-5xl font-black text-[#f07a1f]/60 group-hover:text-[#f07a1f] transition-colors duration-500 italic">
                {cap.number}
              </span>
            </span>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-[#f07a1f] transition-colors duration-300">
            {cap.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-6 font-medium">
            {cap.description}
          </p>

          <ul className="space-y-3">
            {cap.points.map((point, i) => (
              <li key={i} className="text-sm text-foreground/70 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-[#f07a1f] group-hover:scale-125 transition-all duration-300" />
                <span className="group-hover:text-[#f07a1f] transition-colors duration-300">{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-linear-to-tr from-transparent via-[#f07a1f]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

const CapabilitiesSection = () => {
  const { navigateToRoute } = useSectionNavigation();
  const [hoveredCap, setHoveredCap] = useState<typeof capabilitiesData[0] | null>(null);

  return (
    <section className="py-32 bg-background relative overflow-hidden" aria-labelledby="capabilities-heading">
      {/* Background Decorative Blurs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        <motion.div 
          className="grid lg:grid-cols-4 gap-8" 
          variants={stagger} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Header Card / Preview Card */}
          <motion.div className="lg:col-span-1" variants={fadeIn}>
            <div className="bg-slate-900 border border-slate-800 hover:border-primary/50 transition-all duration-500 text-white rounded-2xl p-10 h-full flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              {/* Dynamic Grid Overlay */}
              <div 
                className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.12] transition-opacity duration-500 pointer-events-none"
                style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }}
                aria-hidden="true"
              />
              
              <div className="relative z-10 flex flex-col flex-1 pb-10">
                <div className="w-14 h-1.5 bg-primary mb-8 rounded-full shrink-0" />
                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    {!hoveredCap ? (
                      <motion.div
                        key="default-view"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex flex-col"
                      >
                        <h2 id="capabilities-heading" className="text-3xl lg:text-4xl font-black mb-5 leading-tight tracking-tight">
                          Expertise
                        </h2>
                        <p className="text-slate-400 text-sm leading-relaxed mb-8">
                          Our systematic approach ensures strategic excellence through proven methodologies and expert guidance
                        </p>

                        <div className="grid grid-cols-3 gap-3 mt-auto">
                          <div className="space-y-1">
                            <div className="text-2xl lg:text-3xl font-black text-white">98%</div>
                            <div className="text-[10px] lg:text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Client Satisfaction</div>
                          </div>
                          <div className="space-y-1">
                            <div className="text-2xl lg:text-3xl font-black text-white">250+</div>
                            <div className="text-[10px] lg:text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Projects Delivered</div>
                          </div>
                          <div className="space-y-1">
                            <div className="text-2xl lg:text-3xl font-black text-white">15+</div>
                            <div className="text-[10px] lg:text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Years Experience</div>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={hoveredCap.number}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 flex flex-col"
                      >
                        <div className="mb-4 flex items-center space-x-3">
                          <span className="text-5xl font-black text-[#f07a1f]/80 italic">
                            {hoveredCap.number}
                          </span>
                        </div>
                        <h2 className="text-2xl lg:text-3xl font-bold mb-3 text-[#f07a1f] leading-tight">
                          {hoveredCap.title}
                        </h2>
                        <p className="text-slate-300 text-sm leading-relaxed mb-6 font-medium">
                          {hoveredCap.description}
                        </p>
                        <ul className="space-y-3 mt-auto">
                          {hoveredCap.points.map((point, i) => (
                            <li key={i} className="text-sm font-semibold text-white flex items-start gap-3">
                              <ArrowRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              
              <Button
                onClick={() => navigateToRoute("/expertise")}
                className="bg-[#f07a1f] border-[#f07a1f] hover:bg-[#d96812] hover:border-[#d96812] text-white rounded-full group w-full flex justify-between h-12 shrink-0 relative z-10"
              >
                Explore Our Expertise
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Feature Cards */}
          {capabilitiesData.map((cap) => (
            <CapabilityCard 
              key={cap.number} 
              cap={cap} 
              onMouseEnter={() => setHoveredCap(cap)}
              onMouseLeave={() => setHoveredCap(null)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
