import ExpertiseSection from "@/components/ExpertiseSection";
import { PageLayout } from "@/components/PageLayout";
import ParallaxSection from "@/components/ParallaxSection";
import { pageMetadata } from "@/data/site";
import { useSEO } from "@/hooks/useSEO";

export default function ExpertisePage() {
  useSEO(pageMetadata.expertise);

  return (
    <PageLayout mainClassName="pt-20">
      <ParallaxSection>
        <ExpertiseSection />
      </ParallaxSection>
    </PageLayout>
  );
}
