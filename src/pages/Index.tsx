import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import HeroSection from "@/components/HeroSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ExpertiseSection from "@/components/ExpertiseSection";
import FloTorchSection from "@/components/FloTorchSection";
import ClientsSection from "@/components/ClientsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CaseStudiesSection from "@/components/CaseStudiesSection";
import ServicesSection from "@/components/ServicesSection";
import CTASection from "@/components/CTASection";
import { PageLayout } from "@/components/PageLayout";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useSEO } from "@/hooks/useSEO";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import type { HomeScrollState } from "@/hooks/useSectionNavigation";
import { pageMetadata } from "@/data/site";

/**
 * Index Page
 * 
 * Main assembly point for all high-fidelity sections. 
 * Orchestrates navigation, scroll reveals, and global layout flow.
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
        <ScrollReveal>
          <CapabilitiesSection />
        </ScrollReveal>
      </section>

      <section id="expertise">
        <ScrollReveal>
          <ExpertiseSection />
        </ScrollReveal>
      </section>

      {/* Feature Sections */}
      <section id="flotorch">
        <ScrollReveal>
          <FloTorchSection />
        </ScrollReveal>
      </section>

      <section id="clients">
        <ScrollReveal>
          <ClientsSection />
        </ScrollReveal>
      </section>

      <section id="testimonials">
        <ScrollReveal>
          <TestimonialsSection />
        </ScrollReveal>
      </section>

      <section id="case-studies">
        <ScrollReveal>
          <CaseStudiesSection />
        </ScrollReveal>
      </section>

      <section id="services">
        <ScrollReveal>
          <ServicesSection />
        </ScrollReveal>
      </section>

      <section id="contact">
        <ScrollReveal>
          <CTASection />
        </ScrollReveal>
      </section>
    </PageLayout>
  );
};

export default Index;
