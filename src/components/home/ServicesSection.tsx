import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { ChevronDown, ArrowRight, Wrench } from "lucide-react";
import servicesImage from "@/assets/services-image.jpg";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { Button } from "@/components/ui/button";
import { services } from "@/data/services";

/**
 * ServicesSection
 *
 * Interactive accordion layout with glassmorphism image column.
 * Preserves existing toggle UX while upgrading visual presentation.
 */
const ServicesSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { navigateToSection } = useSectionNavigation();
  const industryServices = [
    {
      ...services[0],
      title: "Finance",
      points: [
        "Banking, lending, and regulatory compliance support",
        "Contracts, documentation, and due diligence advisory",
        "Risk management and governance-aligned legal structuring",
      ],
    },
    {
      ...services[1],
      title: "Health & Family",
      points: [
        "Healthcare policy and institutional legal frameworks",
        "Compliance support for hospitals and care ecosystems",
        "Family welfare and public-health legal advisory",
      ],
    },
    {
      ...services[2],
      title: "Education",
      points: [
        "Regulatory and governance advisory for institutions",
        "Academic policy, accreditation, and compliance support",
        "Contracts and legal structuring for education initiatives",
      ],
    },
    {
      ...services[3],
      title: "Public & Governance",
      points: [
        "Administrative and public policy legal support",
        "Governance framework advisory and implementation",
        "Institutional compliance and dispute-risk mitigation",
      ],
    },
  ];

  return (
    <section className="relative py-32 overflow-hidden" aria-labelledby="services-heading">
      {/* Ambient background */}
      <div className="absolute -top-40 -right-40 w-125 h-125 bg-primary/5 rounded-full blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute -bottom-40 -left-40 w-100 h-100 bg-accent/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />
      {/* Grid pattern */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
           style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "32px 32px" }}
           aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          className="mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-primary/20 backdrop-blur-sm"
          >
            <Wrench className="w-3.5 h-3.5" />
            Industries
          </motion.div>

          <motion.h2
            id="services-heading"
            variants={fadeIn}
            className="text-4xl md:text-5xl font-black tracking-tighter mb-4"
          >
            Service <span className="text-primary italic">Coverage</span>
          </motion.h2>

          <motion.p
            variants={fadeIn}
            className="text-lg text-muted-foreground max-w-2xl leading-relaxed"
          >
            Finance, Health &amp; Family, Education, and Public &amp; Governance
            are among the domains where we deliver specialized legal support.
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-16 items-start"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {/* Image Column */}
          <motion.div className="hidden lg:block relative" variants={fadeIn}>
            <div className="absolute -inset-4 bg-linear-to-br from-primary/10 via-transparent to-accent/10 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none" aria-hidden="true" />
            <div className="relative glass-card rounded-4xl p-3 group">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src={servicesImage}
                  alt="Technology services — cloud and data engineering"
                  width="800"
                  height="1200"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-130 object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              {/* Service count badge */}
              <div className="absolute -bottom-5 -left-5 glass-card rounded-2xl px-5 py-3 flex items-center gap-3 shadow-2xl">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <span className="text-primary font-black text-sm">{industryServices.length}</span>
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-foreground">Services</span>
              </div>
            </div>
          </motion.div>

          {/* Accordion Column */}
          <motion.div className="space-y-3" variants={fadeIn}>
            {industryServices.map((service, i) => (
              <div
                key={i}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  openIndex === i
                    ? "border-primary/30 shadow-xl shadow-primary/5 bg-white/80 dark:bg-slate-900/80"
                    : "border-border/40 hover:border-primary/20 bg-white/40 dark:bg-slate-900/40 backdrop-blur-sm"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className={`w-full flex items-center justify-between p-5 text-left transition-colors duration-300 ${
                    openIndex === i ? "bg-primary/5" : "hover:bg-primary/2"
                  }`}
                  aria-expanded={openIndex === i}
                  aria-controls={`service-content-${i}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 ${
                      openIndex === i
                        ? "bg-primary text-white shadow-lg shadow-primary/30 scale-110"
                        : "bg-primary/10 text-primary"
                    }`} aria-hidden="true">
                      <service.icon className="w-5 h-5" />
                    </div>
                    <span className={`font-bold transition-colors duration-300 ${
                      openIndex === i ? "text-foreground" : "text-muted-foreground"
                    }`}>
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 transition-all duration-300 shrink-0 ${
                      openIndex === i ? "rotate-180 text-primary" : "text-muted-foreground/50"
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === i && (
                    <motion.div
                      id={`service-content-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 pt-2">
                        <ul className="space-y-3 ml-15">
                          {service.points.map((point, j) => (
                            <li key={j} className="text-sm text-muted-foreground flex items-start gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" aria-hidden="true" />
                              {point}
                            </li>
                          ))}
                        </ul>
                        <div className="ml-15 mt-5">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigateToSection("contact")}
                            className="text-primary font-bold hover:text-primary hover:bg-primary/5 rounded-full px-0 group/btn"
                          >
                            Learn More
                            <ArrowRight className="ml-1.5 w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;

