import { HeroSection } from "@/components/home/HeroSection";
import { ManifestoSection } from "@/components/home/ManifestoSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { CultureStripSection } from "@/components/home/CultureStripSection";
import { FeaturedWorkSection } from "@/components/home/FeaturedWorkSection";
import { JournalSection } from "@/components/home/JournalSection";
import { ImpactCtaSection } from "@/components/home/ImpactCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ServicesSection />
      <CultureStripSection />
      <FeaturedWorkSection />
      <JournalSection />
      <ImpactCtaSection />
    </>
  );
}
