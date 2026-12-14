import { workflowCards } from "@/data/reference-content";
import { CheckList, SectionHeading } from "./ui";

export function WorkflowCards({ solutions = false }: { solutions?: boolean }) {
  return <section className={`section centered revised-workflow${solutions ? " blue-wash" : ""}`} id="workflow">
    <div className="wrap">
      <SectionHeading eyebrow="How Tax Velocity Works" title="A Simpler Path from Prepared Return to Confident Sign-off">
        From client document upload to tax-ready file delivery, Tax Velocity automates every stage with reviewer oversight built in at every checkpoint.
      </SectionHeading>
      <ol className="process-cards">
        {workflowCards.map((card, index) => (
          <li key={card.title} className="process-card">
            <div className="process-card-top">
              <img className="process-icon" src={card.icon} alt="" width={56} height={56} loading="lazy" />
              <span>Step {String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{card.title}</h3>
            <p>{card.description}</p>
            <CheckList items={card.checks} />
          </li>
        ))}
      </ol>
      <a className="button" href={solutions ? "#platform" : "#features"}>Explore the Platform</a>
    </div>
  </section>;
}
