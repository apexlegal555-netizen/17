import { useState, useEffect, useCallback, Fragment } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeIn } from "@/lib/animations";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryNavLinks, siteConfig } from "@/data/site";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

/**
 * Navbar Component
 * 
 * High-end navigation bar with dynamic scaling, glassmorphism, 
 * and motion-based interactive indicators.
 */
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const { navigateHome, navigateToRoute, navigateToSection } =
    useSectionNavigation();

  // Close mobile menu on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) setIsOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleNavClick = useCallback(
    (sectionId: string, href?: string) => {
      setIsOpen(false);

      if (href) {
        navigateToRoute(href);
        return;
      }

      navigateToSection(sectionId);
    },
    [navigateToRoute, navigateToSection]
  );

  const handleLogoClick = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    navigateHome();
  }, [navigateHome]);

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out py-0 bg-white shadow-none border-0"
      style={{ background: '#fff' }}
      variants={fadeIn}
      initial="hidden"
      animate="show"
    >
      <div className="container mx-auto px-6 flex items-center justify-between min-h-13.75 gap-0">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center group focus:outline-none"
          onClick={handleLogoClick}
        >
          <img
            src={siteConfig.logoPath}
            alt={`${siteConfig.name} logo`}
            width="250"
            height="89"
            decoding="async"
            className="w-auto transition-all duration-500 group-hover:scale-105 group-active:scale-95 border-0 outline-none bg-transparent shadow-none"
            style={{ height: '89px', border: 0, background: 'transparent', boxShadow: 'none' }}
          />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-1 items-center justify-center gap-2 p-0 m-0 bg-transparent border-0 shadow-none rounded-none">
          {primaryNavLinks.map((link) => {
            const isAboutUs = link.label === "About Us";
            return (
              <Fragment key={link.label}>
                <div
                  className="relative px-4 py-0 m-0 bg-transparent border-0 shadow-none rounded-none"
                  onMouseEnter={() => setHoveredLink(link.label)}
                  onMouseLeave={() => setHoveredLink(null)}
                >
                  <a
                    href={"href" in link ? link.href : `#${link.sectionId}`}
                    className={`relative z-10 text-sm font-semibold transition-all duration-300 active:scale-95 px-2 py-1 focus:outline-none ${
                      hoveredLink === link.label ? "text-primary" : "text-muted-foreground"
                    }`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.sectionId, "href" in link ? link.href : undefined);
                    }}
                    tabIndex={0}
                  >
                    {link.label}
                  </a>
                </div>
                {isAboutUs && (
                  <div className="relative px-4 py-0 m-0 bg-transparent border-0 shadow-none rounded-none">
                    <a
                      href="/contact"
                      className={`relative z-10 text-sm font-semibold transition-all duration-300 active:scale-95 px-2 py-1 focus:outline-none ${
                        hoveredLink === "Contact Us" ? "text-primary" : "text-muted-foreground"
                      }`}
                      onMouseEnter={() => setHoveredLink("Contact Us")}
                      onMouseLeave={() => setHoveredLink(null)}
                      onClick={(e) => { e.preventDefault(); navigateToRoute("/contact"); }}
                      tabIndex={0}
                    >
                      Contact Us
                    </a>
                  </div>
                )}
              </Fragment>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden relative z-60 p-3 rounded-full transition-all active:scale-95 touch-manipulation ${
            isOpen ? "bg-primary text-primary-foreground" : "bg-white/10 text-foreground hover:bg-white/20"
          }`}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          style={{ touchAction: "manipulation" }}
        >
          {isOpen ? <X size={24} strokeWidth={2.5} /> : <Menu size={24} strokeWidth={2.5} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 bg-background/98 backdrop-blur-2xl z-55 lg:hidden flex flex-col items-center justify-center gap-8"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
          >
            <div className="flex flex-col items-center gap-6">
              {primaryNavLinks.map((link, idx) => (
                <motion.a
                  key={link.label}
                  href={"href" in link ? link.href : `#${link.sectionId}`}
                  className="text-3xl font-black tracking-tight text-foreground hover:text-primary transition-colors py-2 px-4 min-h-12 flex items-center active:scale-95"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.sectionId, "href" in link ? link.href : undefined);
                  }}
                  style={{ touchAction: "manipulation" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 }}
              >
                <Button
                  size="xl"
                  onClick={() => navigateToRoute("/contact")}
                  className="rounded-full px-12 mt-4 bg-primary text-primary-foreground"
                >
                  START A PROJECT
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
