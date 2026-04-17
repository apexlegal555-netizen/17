import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Target, ShieldCheck, Lightbulb, Handshake } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import ParallaxSection from "@/components/shared/ParallaxSection";
import { pageMetadata, siteConfig } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const values = [
  {
    icon: Target,
    title: "Excellence",
    desc: "We strive for the highest standards in everything we do, delivering exceptional results that exceed expectations."
  },
  {
    icon: ShieldCheck,
    title: "Integrity",
    desc: "We operate with transparency, honesty, and ethical principles in all our client relationships and business practices."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    desc: "We embrace creative thinking and cutting-edge approaches to solve complex challenges and drive meaningful change."
  },
  {
    icon: Handshake,
    title: "Partnership",
    desc: "We build lasting relationships based on trust, collaboration, and shared commitment to achieving strategic goals."
  }
];

export default function AboutPage() {
  useSEO(pageMetadata.about);

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-125 bg-primary/10 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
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
              About {siteConfig.name}
            </motion.h1>
            <motion.p variants={fadeIn} className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              At {siteConfig.name}, we are dedicated to providing tailor-made advisory solutions that maximize strategic outcomes for our clients. We combine deep industry expertise with innovative approaches to tackle the most complex business challenges.
            </motion.p>
          </motion.div>

          {/* Mission & Vision Section */}
          <motion.div 
            className="grid lg:grid-cols-2 gap-12 items-center mb-32"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div variants={fadeIn} className="glass-card p-10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex items-center gap-3 mb-6">
                <span className="w-10 h-10 rounded-lg bg-primary/20 text-primary font-black grid place-items-center">M</span>
                <h2 className="text-3xl font-black tracking-tight">Our Mission</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed relative z-10">
                At ValuStrat, we are dedicated to providing tailor-made advisory solutions that maximize strategic outcomes for our clients. We combine deep industry expertise with innovative approaches to tackle the most complex business challenges.
              </p>
            </motion.div>

            <motion.div variants={fadeIn} className="glass-card p-10 rounded-[2.5rem] bg-linear-to-br from-[#f07a1f] to-[#d96812] text-white shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
               <div className="relative z-10 text-white/90 space-y-6">
                <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-white/20 text-white font-black grid place-items-center">V</span>
                  <h3 className="text-2xl font-black tracking-tight text-white">Our Vision</h3>
                </div>
                <p>
                  To be the premier strategic advisory firm that transforms businesses through intelligent counsel, innovative solutions, and unwavering commitment to client success.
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
              <h2 className="text-4xl font-black tracking-tighter mb-4">Our Core Values</h2>
              <p className="text-muted-foreground text-lg">These principles guide everything we do and define how we serve our clients</p>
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
                    <div className="p-3 bg-primary/10 text-primary rounded-xl shrink-0 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                      <v.icon className="w-6 h-6" aria-hidden="true" />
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

          {/* Story Section */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="max-w-5xl mx-auto mt-24"
          >
            <motion.div variants={fadeIn} className="text-center mb-12">
              <h2 className="text-4xl font-black tracking-tighter mb-4">Our Story</h2>
              <p className="text-muted-foreground text-lg">A journey of growth, innovation, and unwavering commitment to excellence</p>
            </motion.div>

            <motion.div variants={fadeIn} className="glass-card rounded-[2.5rem] p-12 border border-border/40 shadow-lg">
              <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Our founders recognized the need for a more personalized, results-driven approach to business consulting that goes beyond traditional methodologies.
                </p>
                <p>
                  Over the years, we have grown from a boutique consultancy to a recognized leader in strategic advisory services, serving clients across multiple industries and helping them navigate complex regulatory environments, optimize operations, and achieve sustainable growth.
                </p>
                <p>
                  Today, ValuStrat continues to push the boundaries of what&apos;s possible in strategic consulting, leveraging advanced analytics, industry insights, and innovative frameworks to deliver measurable value for our clients.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}
