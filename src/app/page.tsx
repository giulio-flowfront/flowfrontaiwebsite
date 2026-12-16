import { Hero } from "@/components/front/Hero";
import { MobileStart } from "@/components/front/MobileStart";
import { HowItWorks, InCharge, Pricing, Questions, SetUp, StartBand } from "@/components/front/Sections";
import { SiteFooter } from "@/components/front/SiteChrome";

/**
 * One path down the page: try the inbox, see how it works, see that we set it up, see the price,
 * get the usual questions answered, then one form.
 */
export default function Home() {
  return (
    <div className="fp-site">
      <Hero />
      <main className="fp-rows">
        <HowItWorks />
        <SetUp />
        <InCharge />
        <Pricing />
        <Questions />
      </main>
      <StartBand />
      <SiteFooter />
      <MobileStart />
    </div>
  );
}
