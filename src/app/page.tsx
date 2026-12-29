import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ClientRosterSection } from "@/components/home/ClientRosterSection";
import { ImpactCtaSection } from "@/components/home/ImpactCtaSection";
import { PreFooterVideoSection } from "@/components/home/PreFooterVideoSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ServicesSection />
      <ClientRosterSection />
      <ImpactCtaSection />
      <PreFooterVideoSection />
    </>
  );
}
