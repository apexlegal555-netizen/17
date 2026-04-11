import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wrench } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { services } from "@/data/services";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const stats = [
  { value: "6", label: "Core Service Areas" },
  { value: "500+", label: "Completed Projects" },
  { value: "98%", label: "Client Satisfaction" },
];

export default function ServicesPage() {
  const navigate = useNavigate();
  useSEO(pageMetadata.services);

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
              <Wrench className="w-3 h-3" />
              Beyond AI
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
            >
              Technology{" "}
              <span className="text-primary italic">Services</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              We help businesses solve technology challenges beyond AI — delivering
              services that improve efficiency, reliability, and outcomes at scale.
            </motion.p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-6 max-w-2xl mx-auto mb-24"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={fadeIn}
                className="glass-card p-6 rounded-3xl text-center group hover:-translate-y-1 transition-transform duration-500"
              >
                <div className="text-4xl font-black text-primary tracking-tighter mb-1">
                  {stat.value}
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Services Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeIn}
                className="glass-card rounded-3xl p-8 group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 flex flex-col"
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-black text-foreground mb-1 group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm font-semibold text-primary/70 mb-4">
                  {service.tagline}
                </p>

                <ul className="space-y-2.5 flex-grow">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/40 mt-1.5 shrink-0 group-hover:bg-primary transition-colors" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="glass-card rounded-[2.5rem] p-12 md:p-16 max-w-3xl mx-auto relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-black tracking-tighter mb-4">
                  Ready to get{" "}
                  <span className="text-primary italic">started?</span>
                </h2>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  Tell us about your project and we'll match you with the right
                  service team.
                </p>
                <Button
                  onClick={() => navigate("/contact")}
                  size="lg"
                  className="rounded-full h-14 px-10 font-bold text-base shadow-xl shadow-primary/20 hover:shadow-primary/40 transition-all gap-2 group"
                >
                  Start a Conversation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}
