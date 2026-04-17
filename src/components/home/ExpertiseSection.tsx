import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { Button } from "@/components/ui/button";
import { Building2, ArrowRight } from "lucide-react";

/**
 * ExpertiseSection
 * 
 * Deep-dive into technical capabilities using animated accordions 
 * and data-driven layouts for maximum information density.
 */
export default function ExpertiseSection() {
  const { navigateToSection } = useSectionNavigation();

  return (
    <section id="expertise" className="relative py-32 px-6 mesh-gradient overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-[0.05]" 
           style={{ backgroundImage: "linear-gradient(to right, #ccc 1px, transparent 1px), linear-gradient(to bottom, #ccc 1px, transparent 1px)", backgroundSize: "40px 40px" }} 
      />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header content */}
        <div className="text-center mb-24">
          <motion.div 
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-bold tracking-widest uppercase mb-8 border border-primary/20 backdrop-blur-sm"
          >
            <Building2 className="w-3 h-3" />
            Comprehensive Legal Services
          </motion.div>
          
          <motion.h2 
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black mb-8 tracking-tighter"
          >
            Expert Legal <span className="text-primary italic">Coverage</span>
          </motion.h2>
          
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-lg text-muted-foreground max-w-5xl mx-auto leading-relaxed space-y-4"
          >
            <p>
              We deliver comprehensive legal expertise across all government domains and industries with unmatched professionalism and precision. Our team provides specialized solutions tailored to the unique regulatory and compliance needs of each domain.
            </p>
            <p>
              With 30+ service categories, 100% coverage, and 24/7 support, we ensure reliable legal assistance whenever you need it.
            </p>
            <p>
              From Agriculture &amp; Cooperation to Youth Affairs &amp; Sports - including Defence, Energy, Finance, Environment, Health, IT, and more - we cover every major domain with deep industry knowledge.
            </p>
            <p>
              Don&apos;t see your industry listed? We work across all verticals. Share your domain with us, and we&apos;ll design a customized legal solution that fits perfectly.
            </p>
          </motion.div>
        </div>

        {/* Highlight Stats */}
        <motion.div 
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-16"
        >
          {[
            { value: "30+", label: "Services" },
            { value: "100%", label: "Coverage" },
            { value: "24/7", label: "Support" },
          ].map((stat) => (
            <motion.div 
              key={stat.label} 
              variants={fadeIn}
              className="glass-card p-6 text-center rounded-3xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-500"
            >
              <div className="text-4xl font-black text-primary mb-1 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-black">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Banner Section */}
        <motion.div 
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-8"
        >
          <div className="glass-card rounded-[2.5rem] p-12 md:p-16 max-w-3xl mx-auto relative overflow-hidden text-center">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
            <h3 className="text-3xl md:text-4xl font-black tracking-tighter mb-4 relative z-10">
              Don&apos;t see your <span className="text-primary italic">industry?</span>
            </h3>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto relative z-10">
              We work across all verticals. Tell us about your domain and we&apos;ll architect a solution that fits.
            </p>
            <Button
              onClick={() => navigateToSection("contact")}
              size="lg"
              className="relative z-10 rounded-full h-14 px-10 font-bold text-base bg-[#f07a1f] hover:bg-[#d96812] text-white shadow-xl shadow-[#f07a1f]/25 hover:shadow-[d96812]/40 transition-all gap-2 group"
            >
              Discuss Your Requirements
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
