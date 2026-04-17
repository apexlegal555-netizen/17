import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { ChevronLeft, ChevronRight, Lightbulb } from "lucide-react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

const caseStudies = [
  {
    category: "Fashion Retail Company",
    title: "AI-Powered Fashion Retail Platform",
    description:
      "Built an AI-driven fashion platform using AWS SageMaker for virtual try-ons, Amazon Rekognition for body measurements, and Personalize for styling recommendations.",
    impact:
      "Reduced return rates by up to 60%, increased conversions by 90%, and delivered a personalized shopping experience.",
    color: "from-primary/90 to-primary",
  },
  {
    category: "Professional Services Technology",
    title: "Generative AI Knowledge Platform",
    description:
      "Developed a comprehensive legal knowledge management system integrating 23+ regulatory frameworks with real-time compliance monitoring and automated policy updates.",
    impact:
      "Reduced research time by 75%, saving firms over $3,750 daily, with 90% adoption within three months.",
    color: "from-slate-800 to-slate-900",
  },
  {
    category: "Human Resource Technology",
    title: "AI-Powered HRMS & Labour Analysis",
    description:
      "Built an AI-driven HRMS platform on AWS, modernized into microservices, and deployed AI models for real-time workforce insights.",
    impact:
      "Enabled adaptive workforce planning, AI-driven skill assessment, and targeted learning at scale.",
    color: "from-primary to-primary/60",
  },
];

/**
 * CaseStudiesSection
 *
 * Animated case study slider with directional transitions.
 * Upgraded visual shell with glass cards and modern typography.
 */
const CaseStudiesSection = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const scrollToSection = useSmoothScroll();

  const next = () => {
    setDirection(1);
    setCurrent((c) => (c + 1) % caseStudies.length);
  };
  const prev = () => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + caseStudies.length) % caseStudies.length);
  };
  const goToSlide = (i: number) => {
    setDirection(i > current ? 1 : -1);
    setCurrent(i);
  };

  const cs = caseStudies[current];

  return (
    <section className="relative py-32 overflow-hidden" aria-labelledby="case-studies-heading">
      {/* Ambient background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/5 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none"
           style={{ backgroundImage: "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)", backgroundSize: "32px 32px" }}
           aria-hidden="true"
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div variants={fadeIn}>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-primary/20 backdrop-blur-sm">
              <Lightbulb className="w-3.5 h-3.5" />
              Proven Results
            </div>
            <h2 id="case-studies-heading" className="text-4xl md:text-5xl font-black tracking-tighter mb-4">
              Case <span className="text-primary italic">Studies</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-lg">
              Explore how we've helped organizations transform their business with production-grade AI solutions.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div className="hidden md:flex gap-3" variants={fadeIn}>
            <button
              onClick={prev}
              className="w-14 h-14 rounded-2xl border border-border/40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300"
              aria-label="Previous case study"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              onClick={next}
              className="w-14 h-14 rounded-2xl border border-border/40 bg-white/60 dark:bg-slate-900/60 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-300"
              aria-label="Next case study"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>

        {/* Slider */}
        <div className="min-h-100">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current}
              className="grid md:grid-cols-2 gap-8"
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -40 : 40, transition: { duration: 0.2 } }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Gradient Card */}
              <div
                className={`relative overflow-hidden bg-linear-to-br ${cs.color} rounded-4xl p-10 flex flex-col justify-end min-h-90 text-white shadow-2xl group transition-transform duration-500 hover:scale-[1.02]`}
              >
                <div className="absolute inset-0 bg-black/10 mix-blend-overlay opacity-50 group-hover:opacity-100 transition-opacity duration-500" aria-hidden="true" />
                <div className="relative z-10">
                  <p className="text-[10px] font-black tracking-[0.2em] opacity-70 mb-4 uppercase">{cs.category}</p>
                  <h3 className="text-3xl font-black mb-6 leading-tight tracking-tight">{cs.title}</h3>
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="text-sm font-black uppercase tracking-widest underline underline-offset-4 decoration-2 decoration-transparent hover:decoration-white/50 transition-all text-left flex items-center gap-2 group/btn"
                  >
                    Learn More
                    <span className="opacity-0 -ml-2 transition-all duration-300 group-hover/btn:opacity-100 group-hover/btn:translate-x-1 group-hover/btn:ml-0">→</span>
                  </button>
                </div>
              </div>

              {/* Content Card */}
              <div className="glass-card rounded-4xl p-10 flex flex-col justify-between hover:border-primary/20 transition-colors duration-500">
                <div>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <span className="text-primary font-black text-lg">{current + 1}</span>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">{cs.description}</p>
                </div>
                <div className="mt-8 pt-8 border-t border-border/30">
                  <p className="text-[10px] font-black tracking-[0.2em] text-primary mb-3 uppercase">Business Impact</p>
                  <p className="text-base font-bold text-foreground leading-relaxed">{cs.impact}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile navigation */}
        <div className="flex justify-center gap-4 mt-8 md:hidden" role="group" aria-label="Case study navigation">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-2xl border border-border/40 bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Previous case study"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          <button
            onClick={next}
            className="w-12 h-12 rounded-2xl border border-border/40 bg-white/60 backdrop-blur-sm flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
            aria-label="Next case study"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-3 mt-10" role="tablist" aria-label="Case studies">
          {caseStudies.map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ease-out ${
                i === current ? "w-10 bg-primary shadow-lg shadow-primary/40" : "w-2.5 bg-border hover:bg-primary/50"
              }`}
              role="tab"
              aria-selected={i === current}
              aria-label={`Go to case study ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesSection;

