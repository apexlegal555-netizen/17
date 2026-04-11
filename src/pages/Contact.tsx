import { ContactForm } from "@/components/ContactForm";
import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Mail, Phone, Clock } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { pageMetadata, siteConfig } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.contactEmail,
    href: `mailto:${siteConfig.contactEmail}`,
  },
  {
    icon: Clock,
    label: "Response Time",
    value: "Within 24 hours",
  },
  {
    icon: Phone,
    label: "Consultation",
    value: "Book a free discovery call",
    href: "#contact",
  },
];

export default function ContactPage() {
  useSEO(pageMetadata.contact);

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
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Contact Engineering
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
            >
              Let's Build{" "}
              <span className="text-primary italic">Together</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Tell us about your project and we'll help you find the right
              solution. We typically respond within 24 hours.
            </motion.p>
          </motion.div>

          {/* Content Grid */}
          <motion.div
            className="grid lg:grid-cols-5 gap-12 items-start max-w-6xl mx-auto"
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {/* Contact Form — takes 3 cols */}
            <motion.div
              variants={fadeIn}
              className="lg:col-span-3 rounded-[2.5rem] overflow-hidden bg-section-dark text-white p-8 md:p-12 border border-border/10 shadow-2xl relative"
            >
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" aria-hidden="true" />
              <div className="relative z-10">
                <ContactForm />
              </div>
            </motion.div>

            {/* Contact Details — takes 2 cols */}
            <motion.div
              variants={fadeIn}
              className="lg:col-span-2 space-y-6"
            >
              {contactDetails.map((detail) => (
                <div
                  key={detail.label}
                  className="glass-card rounded-2xl p-6 flex items-start gap-5 group hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    <detail.icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">
                      {detail.label}
                    </p>
                    <p className="text-sm font-semibold text-foreground leading-relaxed">
                      {detail.value}
                    </p>
                  </div>
                </div>
              ))}

              {/* Why {siteConfig.name} */}
              <div className="glass-card rounded-2xl p-6 border-primary/10">
                <h3 className="text-sm font-black uppercase tracking-widest text-primary mb-4">
                  Why {siteConfig.name}?
                </h3>
                <ul className="space-y-3">
                  {[
                    "Production-grade AI architectures",
                    "Proven track record across 150+ enterprises",
                    "Transparent, collaborative process",
                    "Dedicated engineering team per project",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-muted-foreground"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        </div>
        </ParallaxSection>
    </PageLayout>
  );
}
