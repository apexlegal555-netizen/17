import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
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
const CapabilityCard = ({ cap }: { cap: typeof capabilitiesData[0] }) => {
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
      className="perspective-1000"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
    >
      <motion.div
        className="relative h-full overflow-hidden border border-border/50 rounded-2xl p-8 group transition-all duration-500 hover:border-primary/40 bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl shadow-lg hover:shadow-2xl hover:shadow-primary/5"
        variants={fadeIn}
      >
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-8">
            {/* Removed logo/icon here */}
            <span className="text-5xl font-black text-muted-foreground/10 group-hover:text-primary/10 transition-colors duration-500 italic">
              {cap.number}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {cap.title}
          </h3>
          <p className="text-muted-foreground text-sm mb-6 font-medium">
            {cap.description}
          </p>

          <ul className="space-y-3">
            {cap.points.map((point, i) => (
              <li key={i} className="text-sm text-foreground/70 flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary/40 group-hover:bg-primary group-hover:scale-125 transition-all duration-300" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        {/* Shine effect */}
        <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      </motion.div>
    </motion.div>
  );
};

const CapabilitiesSection = () => {
  const { navigateToRoute } = useSectionNavigation();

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
          {/* Header Card */}
          <motion.div className="lg:col-span-1" variants={fadeIn}>
            <div className="bg-slate-900 border border-slate-800 hover:border-primary/50 transition-all duration-500 text-white rounded-2xl p-10 h-full flex flex-col justify-between shadow-2xl relative overflow-hidden group">
              {/* Dynamic Grid Overlay */}
              <div className="absolute inset-0 opacity-[0.03] group-hover:opacity-[0.07] transition-opacity duration-500" 
                   style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "24px 24px" }} 
              />
              
              <div className="relative z-10">
                <div className="w-12 h-1 bg-primary mb-8 rounded-full" />
                <h2 id="capabilities-heading" className="text-4xl font-black mb-6 leading-tight">
                  Expertise
                </h2>
                <p className="text-slate-400 text-sm leading-relaxed mb-10">
                  Our systematic approach ensures strategic excellence through proven methodologies and expert guidance
                </p>

                <div className="grid grid-cols-3 gap-4 mb-10">
                  <div>
                    <div className="text-2xl font-black text-white">98%</div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Client Satisfaction</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white">250+</div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Projects Delivered</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black text-white">15+</div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400">Years Experience</div>
                  </div>
                </div>
              </div>
              
              <Button
                onClick={() => navigateToRoute("/expertise")}
                className="bg-[#f07a1f] border-[#f07a1f] hover:bg-[#d96812] hover:border-[#d96812] text-white rounded-full group w-full flex justify-between h-12"
              >
                Explore Our Expertise
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </motion.div>

          {/* Feature Cards */}
          {capabilitiesData.map((cap) => (
            <CapabilityCard key={cap.number} cap={cap} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CapabilitiesSection;
