import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HeroSection from "@/components/home/HeroSection";
import CapabilitiesSection from "@/components/home/CapabilitiesSection";
import ExpertiseSection from "@/components/home/ExpertiseSection";
import SolutionsSection from "@/components/home/SolutionsSection";
import TeamsSection from "@/components/home/TeamsSection";
import ServicesSection from "@/components/home/ServicesSection";
import { PageLayout } from "@/components/layout/PageLayout";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { useSEO } from "@/hooks/useSEO";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import type { HomeScrollState } from "@/hooks/useSectionNavigation";
import { pageMetadata } from "@/data/site";

/**
 * Index Page
 * 
 * Main assembly point for all high-fidelity sections. 
 * Orchestrates navigation, scroll reveals, and global layout flow.
 * Uses varied 3D reveal effects for each section.
 */
const Index = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const scrollToSection = useSmoothScroll();

  useSEO(pageMetadata.home);

  useEffect(() => {
    const state = location.state as HomeScrollState | null;
    const sectionId = state?.scrollToSection;

    if (!sectionId) {
      return;
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToSection(sectionId);
      });
    });

    navigate(location.pathname, { replace: true, state: null });
  }, [location.pathname, location.state, navigate, scrollToSection]);

  return (
    <PageLayout>
      {/* Core Sections */}
      <section id="home">
        <HeroSection />
      </section>

      <section id="capabilities">
        <ScrollReveal variant="depth">
          <CapabilitiesSection />
        </ScrollReveal>
      </section>

      <section id="expertise">
        <ScrollReveal variant="blur">
          <ExpertiseSection />
        </ScrollReveal>
      </section>

      {/* Feature Sections */}
      <section id="solutions">
        <ScrollReveal variant="flip">
          <SolutionsSection />
        </ScrollReveal>
      </section>

      <section id="services">
        <ScrollReveal variant="depth">
          <ServicesSection />
        </ScrollReveal>
      </section>

      <section id="teams">
        <ScrollReveal variant="flip">
          <TeamsSection />
        </ScrollReveal>
      </section>
    </PageLayout>
  );
};

export default Index;
