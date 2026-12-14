import type { Metadata } from "next";
import { HomeInteractions } from "@/components/home/HomeInteractions";
import { Testimonials } from "@/components/home/Testimonials";
import { Modules } from "@/components/revision/Modules";
import { Benefits, FrequentlyAskedQuestions, IndividualReturns, SolutionsHero } from "@/components/revision/SolutionsSections";
import { ClosingCta, PageDialogs } from "@/components/revision/ui";
import { WorkflowCards } from "@/components/revision/WorkflowCards";
import { reviews } from "@/data/site";

export const metadata: Metadata = {
  title: "Solutions | Tax Velocity",
  description: "Explore Tax Velocity’s tools for document extraction, Form 1040 preparation, and professional review."
};

export default function SolutionsPage() {
  return <>
    <main id="main" className="revised-page solutions-page">
      <SolutionsHero />
      <Benefits />
      <IndividualReturns />
      <Modules />
      <WorkflowCards solutions />
      <Testimonials pages={reviews} />
      <FrequentlyAskedQuestions />
      <ClosingCta solutions />
    </main>
    <PageDialogs />
    <HomeInteractions />
  </>;
}
