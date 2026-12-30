import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { IntegrationsSection } from "@/components/home/IntegrationsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ClientRosterSection } from "@/components/home/ClientRosterSection";
import { PreFooterVideoSection } from "@/components/home/PreFooterVideoSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <IntegrationsSection />
      <ServicesSection />
      <ClientRosterSection />
      <PreFooterVideoSection />
    </>
  );
}
