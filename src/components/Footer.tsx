import { siteConfig } from "@/data/site";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

const Footer = () => {
  const { navigateHome, navigateToRoute } = useSectionNavigation();

  return (
    <footer className="relative bg-section-dark text-slate-200 pt-24 pb-12 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "32px 32px" }} 
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 mb-20">
          {/* Brand */}
          <div className="lg:col-span-5 space-y-6">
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
                  className="w-auto brightness-200 grayscale contrast-125 group-hover:brightness-100 group-hover:grayscale-0 transition-all duration-500 focus-visible:ring-2 focus-visible:ring-primary/70 rounded-full border-0 focus-visible:border-0 outline-none"
                  style={{ height: "89px" }}
                />
              </a>
              <p className="text-slate-400 text-sm leading-relaxed max-w-lg font-medium">
                Email: valustratadvisory@gmail.com
              </p>
              <p className="text-slate-400 text-sm leading-relaxed max-w-lg font-medium">
                Address: Protons Parkside Residency, APT B1 8-2-468/A /1, Road No 5 Banjara Hills, Banjara Hills, Hyderabad, Khairatabad, Telangana, India, 500034
              </p>
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10">
              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Quick Links</h4>
                <ul className="space-y-4">
                    {[
                      { label: "Home", href: "/" },
                      { label: "About Us", href: "/about" },
                      { label: "Expertise", href: "/expertise" },
                      { label: "Services", href: "/services" },
                      { label: "Sectors", href: "/sectors" },
                      { label: "Team", href: "/team" },
                    ].map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          if (item.href === "/") navigateHome();
                          else navigateToRoute(item.href);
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

              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Services</h4>
                <ul className="space-y-4">
                  {[
                    "Industries",
                    "Finance",
                    "Health & Family",
                    "Education",
                  ].map((item) => (
                    <li key={item} className="text-sm font-bold text-slate-400">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-6">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">Contact Us</h4>
                <ul className="space-y-4">
                  <li className="text-sm font-bold text-slate-400">
                    Email: valustratadvisory@gmail.com
                  </li>
                  <li className="text-sm font-bold text-slate-400 leading-relaxed">
                    Address: Protons Parkside Residency, APT B1 8-2-468/A /1, Road No 5 Banjara Hills, Banjara Hills, Hyderabad, Khairatabad, Telangana, India, 500034
                  </li>
                </ul>
              </div>
          </div>
        </div>

        {/* Bottom Credits */}
        <div className="mt-12 pt-12 border-t border-white/5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">
          <p>© 2026 VALUSTRAT ADVISORY SERVICES LLP. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
