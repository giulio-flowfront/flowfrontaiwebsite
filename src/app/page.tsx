import { Hero } from "@/components/front/Hero";
import {
  AutomationStrip,
  DemoBand,
  HowItWorks,
  HubSection,
  Pricing,
  WhoItsFor,
} from "@/components/front/Sections";
import { SiteFooter } from "@/components/front/SiteChrome";

export default function Home() {
  return (
    <div className="fp-site">
      <Hero />
      <main>
        <HowItWorks />
        <HubSection />
        <WhoItsFor />
        <Pricing />
        <AutomationStrip />
      </main>
      <DemoBand />
      <SiteFooter />
    </div>
  );
}
