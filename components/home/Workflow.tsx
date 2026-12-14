import { Cta, Icon } from "@/components/ui";
import type { WorkflowStep } from "@/data/site";

export function Workflow({ steps }: { steps: readonly WorkflowStep[] }) {
  return (
    <section className="section centered" id="workflow">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">How Tax Velocity works</p>
          <h2>A Simpler Path from Prepared Return to Confident Sign-off</h2>
          <p>From preparing assigned tax forms to reviewing every detail, Tax Velocity brings AI-powered preparation and professional oversight into one connected workflow.</p>
        </div>
        <ol className="workflow">{steps.map((step, index) => (
            <li key={step.title}>
              <div className="workflow-symbol" aria-hidden="true"><span className="workflow-empty"><Icon href={step.icon} /></span><img className="workflow-icon" src={step.image} alt="" width={136} height={136} loading="lazy" /></div>
              <span className="step-number" aria-hidden="true">{index + 1}</span>
              <h3>{step.title}</h3><p>{step.description}</p>
            </li>
          ))}</ol>
        <Cta className="button" href="#features">Explore the Platform</Cta>
      </div>
    </section>
  );
}
