import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { ClientRosterSection } from "@/components/home/ClientRosterSection";
import { FeaturedWorkSection } from "@/components/home/FeaturedWorkSection";
import { ImpactCtaSection } from "@/components/home/ImpactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ServicesSection />
      <ClientRosterSection />
      <FeaturedWorkSection />
      <ImpactCtaSection />
    </>
  );
}
