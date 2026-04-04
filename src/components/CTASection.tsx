import teamImage from "@/assets/team-image.jpg";
import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { ContactForm } from "./ContactForm";
import { Button } from "@/components/ui/button";
import { ArrowRight, Mail, Users } from "lucide-react";
import { siteConfig } from "@/data/site";

/**
 * CTASection
 * 
 * Final conversion block featuring a dual-purpose layout 
 * for both client acquisition and talent recruitment.
 */
const CTASection = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden" id="contact" aria-labelledby="cta-heading">
      {/* Background Flow Element */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[120%] h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="text-center mb-20" 
          variants={stagger} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
        >
          <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
            Contact Engineering
          </motion.div>
          <motion.h2
            id="cta-heading"
            className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tighter"
            variants={fadeIn}
          >
            Ready to <span className="text-primary italic">Transform</span> <br /> Your Business?
          </motion.h2>
          <motion.p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed" variants={fadeIn}>
            Join the forward-thinking organizations building their future on our 
            dependable AI infrastructure. Let's start the conversation.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid lg:grid-cols-2 gap-12 items-stretch" 
          variants={stagger} 
          initial="hidden" 
          whileInView="show" 
          viewport={{ once: true }}
        >
          {/* Contact Form Container - Provided dark wrapper */}
          <motion.div variants={fadeIn} className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl bg-section-dark text-white p-8 md:p-12 border border-border/10">
             <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true"></div>
            <div className="relative z-10">
              <ContactForm />
            </div>
          </motion.div>

          {/* Join Team / Recruitment Block */}
          <motion.div className="relative rounded-[2.5rem] overflow-hidden group shadow-2xl" variants={fadeIn}>
            <img
              src={teamImage}
              alt={`${siteConfig.name} team collaborating`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            
            <div className="relative z-10 h-full flex flex-col justify-end p-12 space-y-8">
              <div className="glass-card p-8 rounded-3xl border-white/10 backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Users className="text-primary w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black text-white">Join Our Team</h3>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  Be part of a high-performing group of engineers and researchers solving 
                  complex challenges and shaping the future of industrial AI.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    asChild
                    variant="default"
                    className="rounded-full h-12 px-8 font-bold bg-primary text-white group"
                  >
                    <a href={`mailto:${siteConfig.careersEmail}`}>
                      SEE OPEN ROLES
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </Button>
                  <Button 
                    asChild
                    variant="outline"
                    className="rounded-full h-12 px-8 font-bold text-white border-white/20 hover:bg-white/10"
                  >
                    <a href={`mailto:${siteConfig.careersEmail}`}>
                      OUR CULTURE
                      <Mail className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
