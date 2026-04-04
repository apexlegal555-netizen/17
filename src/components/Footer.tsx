import { useState } from "react";
import { Send, Cpu, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { footerLinkGroups, siteConfig } from "@/data/site";
import { env } from "@/lib/env";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

const Footer = () => {
  const { navigateHome, navigateToRoute, navigateToSection } =
    useSectionNavigation();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus("error");
      setErrorMessage("Please enter a valid email address");
      return;
    }

    setStatus("loading");

    try {
      if (env.isProd) {
        throw new Error(
          `Newsletter signups are not configured yet. Please email ${siteConfig.contactEmail}.`
        );
      }

      await new Promise((resolve) =>
        setTimeout(resolve, env.isTest ? 10 : 600)
      );
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 3000);
      setErrorMessage("");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : `Could not subscribe. Please email ${siteConfig.contactEmail}.`
      );
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-section-dark text-slate-200 pt-24 pb-12 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} 
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-6">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateHome();
                }}
                className="inline-block group"
              >
                <img
                  src="/ValuStratlogo.png"
                  alt="ValuStrat logo"
                  className="h-12 w-auto brightness-200 grayscale contrast-125 group-hover:brightness-100 group-hover:grayscale-0 transition-all duration-500 focus-visible:ring-2 focus-visible:ring-primary/70 rounded-full"
                />
              </a>
              <p className="text-slate-400 text-lg leading-relaxed max-w-sm font-medium">
                Powering the next generation of <span className="text-white italic">dependable</span> AI infrastructure through disciplined engineering.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-primary">Technical Updates</h4>
              <p className="text-slate-500 text-sm">Join 5,000+ engineers receiving our monthly AI architecture reviews.</p>
              <form onSubmit={handleSubscribe} className="space-y-3 max-w-sm">
                <div className="flex gap-2 relative">
                  <Input 
                    type="email"
                    placeholder="name@company.com" 
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    disabled={status === "loading" || status === "success"}
                    className={`bg-white/5 border-white/10 rounded-full h-12 transition-all ${
                      status === "error" ? "border-red-500/50 focus-visible:ring-red-500/20" : "focus-visible:ring-primary focus-visible:border-primary"
                    }`}
                  />
                  <Button 
                    type="submit" 
                    size="icon" 
                    disabled={status === "loading" || status === "success"}
                    className="rounded-full h-12 w-12 shrink-0 bg-primary hover:bg-primary/90 transition-all duration-300"
                  >
                    {status === "loading" ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : status === "success" ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                  </Button>
                </div>
                
                {status === "error" && (
                  <p className="text-red-400 text-xs font-medium flex items-center gap-1.5 pl-4">
                    <AlertCircle className="w-3 h-3" />
                    {errorMessage}
                  </p>
                )}
                {status === "success" && (
                  <p className="text-emerald-400 text-xs font-medium flex items-center gap-1.5 pl-4">
                    <CheckCircle2 className="w-3 h-3" />
                    Subscribed to architecture updates
                  </p>
                )}
              </form>
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
            {Object.entries(footerLinkGroups).map(([title, items]) => (
              <div key={title} className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">{title}</h4>
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={"sectionId" in item ? `#${item.sectionId}` : item.href}
                        onClick={(e) => {
                          if (typeof item.sectionId === "string") {
                            e.preventDefault();
                            navigateToSection(item.sectionId);
                          } else if (typeof item.href === "string" && item.href.startsWith("/")) {
                            e.preventDefault();
                            navigateToRoute(item.href);
                          }
                        }}
                        className="text-sm font-bold text-slate-400 hover:text-primary transition-all duration-300 hover:translate-x-1 flex items-center group w-fit"
                      >
                        <span className="w-0 h-px bg-primary mr-0 group-hover:w-3 group-hover:mr-2 transition-all duration-300" />
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Status & Social */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Status Indicator */}
          <div className="flex items-center gap-4 px-4 py-2 bg-white/5 rounded-full border border-white/10 backdrop-blur-md">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Cpu className="w-3 h-3" />
              Global Nodes: Operational
            </span>
          </div>

          {/* Social Icons - Hidden until real social URLs are available */}
          {/*
          <div className="flex gap-4">
            {[
              { Icon: Linkedin, href: "https://linkedin.com/company/valustrat", label: "LinkedIn" },
              { Icon: Youtube, href: "https://youtube.com/@valustrat", label: "YouTube" },
              { Icon: Facebook, href: "#", label: "Facebook" },
              { Icon: Twitter, href: "https://twitter.com/valustrat", label: "Twitter / X" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-primary/20 hover:text-primary hover:border-primary/40 hover:-translate-y-1 transition-all duration-300"
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
          */}
        </div>

        {/* Bottom Credits */}
        <div className="mt-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
          <p>© {currentYear} ValuStrat Applied AI Engineering.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Protocol</a>
            <a href="#" className="hover:text-primary transition-colors">System Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
