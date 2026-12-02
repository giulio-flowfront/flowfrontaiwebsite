import { Hero } from "@/components/front/Hero";
import {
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
      <main className="fp-rows">
        <HowItWorks />
        <HubSection />
        <WhoItsFor />
        <Pricing />
      </main>
      <DemoBand />
      <SiteFooter />
    </div>
  );
}
