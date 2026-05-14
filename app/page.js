import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { IntroSection } from "../components/IntroSection";
import { LaboratoryStrip } from "../components/LaboratoryStrip";
import { ProcessSection } from "../components/ProcessSection";
import { ServicesSection } from "../components/ServicesSection";
import { SupplementsStrip } from "../components/SupplementsStrip";
import { OfficesSection } from "../components/OfficesSection";
import { PrivateLabelSection } from "../components/PrivateLabelSection";
import { ExportSection } from "../components/ExportSection";
import { FinalCTA } from "../components/FinalCTA";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntroSection />
        <LaboratoryStrip />
        <ProcessSection />
        <ServicesSection />
        <SupplementsStrip />
        <OfficesSection />
        <PrivateLabelSection />
        <ExportSection />
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
