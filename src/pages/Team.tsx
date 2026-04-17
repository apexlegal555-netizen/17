import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Users } from "lucide-react";
import { PageLayout } from "@/components/layout/PageLayout";
import ParallaxSection from "@/components/shared/ParallaxSection";
import { pageMetadata } from "@/data/site";
import { teamMembers } from "@/data/team";
import { useSEO } from "@/hooks/useSEO";

export default function TeamPage() {
  useSEO(pageMetadata.team);

  const teamStats = [
    { value: "6", label: "Core Leaders" },
    { value: "20+", label: "Years Experience" },
    { value: "8", label: "Industry Domains" },
  ];

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-125 bg-primary/8 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
        <div className="absolute top-36 right-0 w-72 h-72 bg-accent/10 blur-[100px] rounded-full pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <ParallaxSection>
        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center max-w-4xl mx-auto mb-14"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-8"
            >
              <Users className="w-3 h-3" />
              Our Team
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tight mb-6"
            >
              The People Behind{" "}
              <span className="text-primary">the Engineering</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto"
            >
              A diverse group of engineers, researchers, and strategists with
              decades of combined experience across multiple industries.
            </motion.p>
          </motion.div>

          {/* Team Stats */}
          <motion.div
            className="grid grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto mb-16"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {teamStats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeIn}
                className="glass-card rounded-2xl px-4 py-5 text-center border border-border/50"
              >
                <div className="text-3xl md:text-4xl font-black tracking-tight text-primary">{stat.value}</div>
                <div className="text-[10px] font-black uppercase tracking-[0.18em] text-muted-foreground mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* Team Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {teamMembers.map((member) => (
              <motion.div
                key={member.name}
                variants={fadeIn}
                className="relative glass-card rounded-3xl p-8 group hover:border-primary/30 hover:-translate-y-1.5 transition-all duration-500 overflow-hidden"
              >
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-linear-to-br from-primary/5 via-transparent to-accent/10" />

                {/* Avatar */}
                <div className="mb-6 relative z-10">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-linear-to-br ${member.gradient} flex items-center justify-center text-white font-black text-2xl shadow-lg ring-1 ring-white/10`}
                  >
                    {member.name[0]}
                  </div>
                </div>

                <h3 className="relative z-10 text-xl font-black text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="relative z-10 inline-flex px-2.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-black uppercase tracking-[0.18em] text-primary/80 mb-4">
                  {member.title}
                </p>
                <p className="relative z-10 text-sm text-muted-foreground leading-relaxed">
                  {member.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}
