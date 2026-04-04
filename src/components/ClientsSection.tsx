import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { Building2 } from "lucide-react";

const clients = [
  "L'Oreal", "Comcast", "Johnson & Johnson", "Cloudticity", "TruU",
  "CSSI", "WorkSpan", "Astound", "E8 Security", "Dimagi",
  "Shapa", "PathPresenter", "Frequence", "Hive Data", "DeepForest",
];

/**
 * ClientsSection
 *
 * A high-contrast trust-signal strip with dual-direction marquees,
 * glassmorphism name cards, and an animated section header.
 */
const ClientsSection = () => {
  return (
    <section className="relative py-24 bg-section-dark overflow-hidden" aria-labelledby="clients-heading">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" aria-hidden="true" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          className="text-center mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <motion.div
            variants={fadeIn}
            className="inline-flex items-center gap-2 bg-white/5 text-white/60 px-4 py-2 rounded-full text-xs font-black tracking-widest uppercase mb-6 border border-white/10 backdrop-blur-sm"
          >
            <Building2 className="w-3.5 h-3.5" />
            Trusted Partners
          </motion.div>

          <motion.h2
            id="clients-heading"
            variants={fadeIn}
            className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tighter"
          >
            150+ Enterprise <span className="text-primary italic">Partnerships</span>
          </motion.h2>

          <motion.p
            variants={fadeIn}
            className="text-slate-400 text-lg max-w-xl mx-auto"
          >
            From Fortune 500 leaders to high-growth startups — trusted across every industry vertical.
          </motion.p>
        </motion.div>
      </div>

      {/* Marquee Row 1 — forward */}
      <div className="overflow-hidden mb-5">
        <div className="flex marquee">
          {[...clients, ...clients].map((client, i) => (
            <div
              key={`fwd-${i}`}
              className="flex items-center justify-center px-4 shrink-0"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-7 py-4 hover:bg-primary/20 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
                <span className="text-sm font-bold text-white/60 hover:text-white whitespace-nowrap transition-colors">
                  {client}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 — reverse */}
      <div className="overflow-hidden">
        <div className="flex marquee-reverse">
          {[...clients.slice().reverse(), ...clients.slice().reverse()].map((client, i) => (
            <div
              key={`rev-${i}`}
              className="flex items-center justify-center px-4 shrink-0"
            >
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-7 py-4 hover:bg-primary/20 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
                <span className="text-sm font-bold text-white/60 hover:text-white whitespace-nowrap transition-colors">
                  {client}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientsSection;

