import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { expertiseData, stats } from "@/data/expertise";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { Button } from "@/components/ui/button";
import { 
  Accordion, 
  AccordionContent, 
  AccordionItem, 
  AccordionTrigger 
} from "@/components/ui/accordion";
import { Layers, Rocket, BrainCircuit, ShieldAlert, Cpu } from "lucide-react";

const icons = [BrainCircuit, Layers, Rocket, Cpu, ShieldAlert];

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
            <span className="w-2 h-2 bg-primary rounded-full animate-ping"></span>
            Technical Deep-Dive
          </motion.div>
          
          <motion.h2 
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black mb-8 tracking-tighter"
          >
            Our Technical <span className="text-primary italic">Expertise</span>
          </motion.h2>
          
          <motion.p 
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
          >
            From low-latency inference to highly-distributed training clusters, 
            we engineer robust AI foundations for the enterprise.
          </motion.p>
        </div>

        {/* Highlight Stats */}
        <motion.div 
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24"
        >
          {stats.map((stat) => (
            <motion.div 
              key={stat.label} 
              variants={fadeIn}
              className="glass-card p-10 text-center rounded-3xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-500"
            >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
              <div className="text-6xl font-black text-primary mb-4 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-sm uppercase tracking-widest text-muted-foreground font-bold">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Practice/Expertise Areas */}
        <motion.div 
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start"
        >
          {expertiseData.map((area, index) => {
            const Icon = icons[index % icons.length];
            return (
              <motion.div 
                key={area.title} 
                variants={fadeIn}
                className="glass-card rounded-[2.5rem] p-10 h-full border border-primary/5 hover:border-primary/20 transition-all duration-700"
              >
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <Icon size={32} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-foreground leading-tight">
                      {area.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {area.description}
                    </p>
                  </div>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1" className="border-none">
                    <AccordionTrigger className="hover:no-underline py-2 text-primary text-sm font-bold tracking-wider uppercase group">
                      <span className="opacity-70 group-hover:opacity-100 transition-opacity">
                        View Core Capabilities ({area.items.length})
                      </span>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-4 border-t border-primary/10 mt-2">
                        {area.items.map((item) => (
                          <div key={item} className="flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors group">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-all shrink-0" />
                            {item}
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Banner Section */}
        <motion.div 
          variants={fadeIn}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mt-24 p-1 rounded-[3rem] bg-gradient-to-r from-primary via-accent to-primary bg-[length:200%_auto] animate-gradient-spin"
        >
          <div className="bg-section-dark rounded-[2.8rem] p-12 md:p-20 text-center relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <h3 className="text-3xl md:text-5xl font-black text-white mb-8 relative z-10 leading-tight">
              Ready to <span className="text-primary italic underline decoration-accent decoration-wavy underline-offset-8">accelerate</span> <br /> your AI infrastructure?
            </h3>
            <Button
              onClick={() => navigateToSection("contact")}
              className="relative z-10 h-16 px-12 rounded-full font-bold tracking-widest uppercase shadow-2xl shadow-primary/40"
            >
              Schedule Architecture Review
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
