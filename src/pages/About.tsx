import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Target, ShieldCheck, Lightbulb, Handshake } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { pageMetadata, siteConfig } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const values = [
  {
    icon: Target,
    title: "Excellence",
    desc: "We strive for the highest standards in everything we do, delivering exceptional outcomes."
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "We operate with transparency, honesty, and ethical principles in all our data practices."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We embrace cutting-edge AI approaches to solve complex challenges and drive change."
  },
  {
    icon: Handshake,
    title: "Partnership",
    desc: "We build lasting relationships based on trust, collaboration, and shared commitment."
  }
];

export default function AboutPage() {
  useSEO(pageMetadata.about);

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
             style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "32px 32px" }}
             aria-hidden="true"
        />

        <ParallaxSection>
        <div className="container mx-auto px-6 relative z-10">
          {/* Header Section */}
          <motion.div 
            className="text-center max-w-4xl mx-auto mb-24"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6">
              About {siteConfig.name}
            </motion.div>
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
              Engineering the <span className="text-primary italic">Future</span>
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              At {siteConfig.name}, we provide production-grade AI solutions and algorithmic architecture that maximizes strategic outcomes for enterprise scale organizations.
            </motion.p>
          </motion.div>

          {/* Vision & Story Section */}
          <motion.div 
            className="grid lg:grid-cols-2 gap-12 items-center mb-32"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeIn} className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h2 className="text-3xl font-black mb-6 tracking-tight relative z-10">Our Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                To be the premier AI engineering firm that transforms legacy businesses through intelligent computation, robust architectures, and uncompromising commitments to scalability and data security.
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="glass-card p-10 rounded-[2.5rem] bg-slate-900 dark:bg-slate-950 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <div className="relative z-10 text-white/90 space-y-6">
                <h3 className="text-2xl font-black tracking-tight text-white">Our Journey</h3>
                <p>
                  Started by engineers who saw the gap between experimental models and production systems, we built our foundation on transforming AI research into reliable enterprise software.
                </p>
                <p>
                  Today, ValuStrat stands as a pillar of structural integrity in a rapidly accelerating ecosystem, pushing the boundaries of what is computationally possible while minimizing operational risk.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Core Values Section */}
          <motion.div 
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <motion.div variants={fadeIn} className="text-center mb-16">
              <h2 className="text-4xl font-black tracking-tighter mb-4">Core <span className="text-primary italic">Principles</span></h2>
              <p className="text-muted-foreground text-lg">The structural logic governing our engineering culture.</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {values.map((v, i) => (
                <motion.div 
                  key={v.title}
                  variants={fadeIn}
                  custom={i}
                  className="glass-card p-8 rounded-3xl group hover:border-primary/30 transition-all duration-500"
                >
                  <div className="flex gap-6 items-start">
                    <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                      <v.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{v.title}</h4>
                      <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}
