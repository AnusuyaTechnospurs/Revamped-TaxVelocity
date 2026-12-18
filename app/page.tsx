import { Comparison } from "@/components/home/Comparison";
import { FilingAnnouncement } from "@/components/home/FilingAnnouncement";
import { Hero } from "@/components/home/Hero";
import { HomeInteractions } from "@/components/home/HomeInteractions";
import { Integrations } from "@/components/home/Integrations";
import { Metrics } from "@/components/home/Metrics";
import { Pilot } from "@/components/home/Pilot";
import { Resources } from "@/components/home/Resources";
import { Security } from "@/components/home/Security";
import { Testimonials } from "@/components/home/Testimonials";
import { Capabilities, WhyTaxVelocity } from "@/components/revision/HomeSections";
import { PainPoints } from "@/components/revision/PainPoints";
import { ClosingCta, PageDialogs } from "@/components/revision/ui";
import { WorkflowCards } from "@/components/revision/WorkflowCards";
import { capabilities, revisedMetrics, revisedStats, rotatingStats } from "@/data/reference-content";
import { securityLogos, taxStackLogos, resources, reviews, pilotChecklist } from "@/data/site";

export default function HomePage() {
  return <>
    <main id="main" className="revised-page home-page">
      <FilingAnnouncement />
      <Hero stats={revisedStats} />
      <Metrics items={revisedMetrics} />
      <PainPoints />
      <Comparison />
      <Capabilities />
      <WorkflowCards />
      <Security logos={securityLogos} />
      <WhyTaxVelocity />
      <Pilot items={pilotChecklist} />
      <Resources items={resources} />
      <Integrations logos={taxStackLogos} />
      <Testimonials pages={reviews} />
      <ClosingCta />
    </main>
    <PageDialogs />
    <HomeInteractions features={capabilities} heroStats={revisedStats} alternateHeroStats={rotatingStats} />
  </>;
}
