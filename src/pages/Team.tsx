import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Users } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { pageMetadata } from "@/data/site";
import { teamMembers } from "@/data/team";
import { useSEO } from "@/hooks/useSEO";

export default function TeamPage() {
  useSEO(pageMetadata.team);

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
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
            className="text-center max-w-3xl mx-auto mb-20"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6"
            >
              <Users className="w-3 h-3" />
              Our Team
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
            >
              The People Behind{" "}
              <span className="text-primary italic">the Engineering</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              A diverse group of engineers, researchers, and strategists with
              decades of combined experience across multiple industries.
            </motion.p>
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
                className="glass-card rounded-3xl p-8 group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500"
              >
                {/* Avatar */}
                <div className="mb-6">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.gradient} flex items-center justify-center text-white font-black text-2xl shadow-lg`}
                  >
                    {member.name[0]}
                  </div>
                </div>

                <h3 className="text-xl font-black text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {member.name}
                </h3>
                <p className="text-xs font-black uppercase tracking-widest text-primary/70 mb-4">
                  {member.title}
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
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
