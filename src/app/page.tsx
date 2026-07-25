import { Hero } from "@/components/sections/Hero";
import { TrustBar } from "@/components/sections/TrustBar";
import { SolutionsGrid } from "@/components/sections/SolutionsGrid";
import { PumpsSection } from "@/components/sections/PumpsSection";
import { WellsSection } from "@/components/sections/WellsSection";
import { SolarSection } from "@/components/sections/SolarSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Gallery } from "@/components/sections/Gallery";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { FinalCta } from "@/components/sections/FinalCta";
import { JsonLd } from "@/components/ui/JsonLd";
import { generalFaq } from "@/data/faq";
import { faqSchema } from "@/lib/seo";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <SolutionsGrid />
      <PumpsSection />
      <WellsSection />
      <SolarSection />
      <ProcessTimeline />
      <WhyChooseUs />
      <Gallery />
      <ServiceArea />
      <FaqAccordion items={generalFaq} background="surface" />
      <FinalCta />
      <JsonLd data={faqSchema(generalFaq)} />
    </>
  );
}
