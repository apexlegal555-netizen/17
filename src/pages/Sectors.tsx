import { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn, stagger } from "@/lib/animations";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Search } from "lucide-react";
import { PageLayout } from "@/components/PageLayout";
import { pageMetadata } from "@/data/site";
import { sectors } from "@/data/sectors";
import { useSEO } from "@/hooks/useSEO";

export default function SectorsPage() {
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const navigate = useNavigate();
  useSEO(pageMetadata.sectors);

  const filtered = sectors.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.desc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <PageLayout mainClassName="pt-32 pb-24 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-125 bg-primary/8 blur-[120px] rounded-full pointer-events-none" aria-hidden="true" />
        <div
          className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "32px 32px",
          }}
          aria-hidden="true"
        />

        <div className="container mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            className="text-center max-w-3xl mx-auto mb-16"
            variants={stagger}
            initial="hidden"
            animate="show"
          >
            <motion.div
              variants={fadeIn}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest mb-6"
            >
              <Building2 className="w-3 h-3" />
              30+ Specialized Sectors
            </motion.div>
            <motion.h1
              variants={fadeIn}
              className="text-5xl md:text-7xl font-black tracking-tighter mb-6"
            >
              Expert Legal{" "}
              <span className="text-primary italic">Coverage</span>
            </motion.h1>
            <motion.p
              variants={fadeIn}
              className="text-xl text-muted-foreground leading-relaxed"
            >
              Comprehensive legal expertise across all government sectors and industries, delivering specialized solutions with unmatched professionalism.
            </motion.p>

            <motion.div variants={fadeIn} className="mt-10 grid grid-cols-3 gap-4 text-left">
              <div className="rounded-2xl border border-border/50 bg-background/70 px-4 py-3">
                <div className="text-2xl font-black text-foreground">30+</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">Sectors</div>
              </div>
              <div className="rounded-2xl border border-border/50 bg-background/70 px-4 py-3">
                <div className="text-2xl font-black text-foreground">100%</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">Coverage</div>
              </div>
              <div className="rounded-2xl border border-border/50 bg-background/70 px-4 py-3">
                <div className="text-2xl font-black text-foreground">24/7</div>
                <div className="text-xs uppercase tracking-wide text-muted-foreground">Support</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Search */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            className="max-w-md mx-auto mb-16"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search sectors..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 h-12 rounded-full border border-border/50 bg-background/80 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-sm"
                aria-label="Search sectors"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Button
                type="button"
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                Grid
              </Button>
              <Button
                type="button"
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                List
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("");
                  setViewMode("grid");
                }}
              >
                Revert to Original
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="show"
            className="text-center mb-10"
          >
            <h2 className="text-2xl md:text-3xl font-black text-foreground">All Sectors</h2>
            <p className="text-sm text-muted-foreground mt-2">Explore our comprehensive sector coverage</p>
          </motion.div>

          {/* Sectors Grid */}
          {filtered.length === 0 ? (
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="show"
              className="text-center py-24 text-muted-foreground"
            >
              No sectors match "{search}".
            </motion.div>
          ) : (
            <motion.div
              className={`grid gap-6 mb-24 ${
                viewMode === "grid"
                  ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "grid-cols-1"
              }`}
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.05 }}
            >
              {filtered.map((sector) => (
                <motion.div
                  key={sector.title}
                  variants={fadeIn}
                  className="glass-card rounded-3xl p-7 group hover:border-primary/30 hover:-translate-y-1 transition-all duration-500 flex flex-col"
                >
                  {/* Icon removed */}

                  <h3 className="text-lg font-black text-foreground mb-2 group-hover:text-primary transition-colors duration-300 leading-tight">
                    {sector.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 grow">
                    {sector.desc}
                  </p>

                  <Button
                    variant="outline"
                    className="mt-auto w-fit rounded-full border-primary/20 hover:border-primary/50"
                  >
                    Learn More
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          )}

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
                  Don't see your{" "}
                  <span className="text-primary italic">industry?</span>
                </h2>
                <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
                  We work across all verticals. Tell us about your domain and
                  we'll architect a solution that fits.
                </p>
                <Button
                  onClick={() => navigate("/contact")}
                  size="lg"
                  className="rounded-full h-14 px-10 font-bold text-base bg-[#f07a1f] hover:bg-[#d96812] text-white shadow-xl shadow-[#f07a1f]/25 hover:shadow-[#d96812]/40 transition-all gap-2 group"
                >
                  Discuss Your Sector
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
    </PageLayout>
  );
}
