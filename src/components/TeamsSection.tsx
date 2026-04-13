import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

const TeamsSection = () => (
  <section className="relative py-32 overflow-hidden" id="teams" aria-labelledby="teams-heading">
    <div className="container mx-auto px-6 relative z-10">
      <motion.div
        className="glass-card rounded-4xl p-8 md:p-10 h-full"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase border border-primary/20 backdrop-blur-sm mb-6">
          <span className="w-2 h-2 bg-primary rounded-full animate-ping" />
          Team Strength
        </div>
        <h3 id="teams-heading" className="text-3xl md:text-4xl font-black tracking-tighter leading-tight mb-6">
          The People Behind <span className="text-primary italic">the Engineering</span>
        </h3>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          At the heart of our success is a passionate and diverse team of engineers, researchers, and strategists who bring decades of collective expertise across multiple industries. With a shared commitment to innovation, precision, and excellence, our professionals combine deep technical knowledge with sharp strategic insight to solve complex challenges and deliver transformative, high-impact solutions for our clients.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-8">
          Led by 6 core leaders with an average of 20+ years of hands-on experience, our team draws from 8 diverse industry domains. This rich blend of technical mastery, practical wisdom, and cross-sector perspectives enables us to engineer reliable, scalable, and future-ready outcomes that drive real business and technological advancement.
        </p>
        <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border/50">
          <div className="space-y-1">
            <p className="text-2xl font-black tracking-tighter text-foreground">6</p>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Core Leaders</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-black tracking-tighter text-foreground">20+</p>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Avg. Years</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-black tracking-tighter text-foreground">8</p>
            <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">Domains</p>
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default TeamsSection;
