import { HeroSection } from "@/components/home/hero-section";
import { ModalitiesSection } from "@/components/home/modalities-section";
import { PipelineDashboard } from "@/components/home/pipeline-dashboard";
import { PartnersSection } from "@/components/home/partners-section";
import { TeamHighlight } from "@/components/home/team-highlight";
import { NewsSection } from "@/components/home/news-section";
import { CTABanner } from "@/components/home/cta-banner";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ModalitiesSection />
      <PipelineDashboard />
      <PartnersSection />
      <TeamHighlight />
      <NewsSection />
      <CTABanner />
    </>
  );
}
