import { capabilities, capabilityPageSize, trustCards } from "@/data/reference-content";
import { Icon } from "@/components/ui";
import { SectionHeading } from "./ui";

export function Capabilities() {
  const pageStarts = capabilities.flatMap((_, index) => index % capabilityPageSize === 0 ? [index] : []);

  return <section className="section tone revised-capabilities" id="features">
    <div className="wrap">
      <SectionHeading eyebrow="Platform Capabilities" title="Everything Your Firm Needs to Prepare, Review, and Verify Tax Returns Faster">
        Tax Velocity is purpose-built for preparers and reviewers who handle high-volume document workloads. Every feature has been designed around how tax professionals actually work.
      </SectionHeading>
      <div className="features-grid">
        <div className="capability-selector">
          <div className="preview-dots capability-pages" role="group" aria-label="Capability groups">
            {pageStarts.map((start, page) => (
              <button key={start} type="button" data-feature-start={start} aria-pressed={page === 0}
                aria-label={`Capabilities ${start + 1} to ${Math.min(start + capabilityPageSize, capabilities.length)}`}
                aria-controls={`capability-group-${page + 1}`} />
            ))}
          </div>
          {pageStarts.map((start, page) => (
            <div key={start} id={`capability-group-${page + 1}`} className="feature-list" role="group"
              aria-label={`Platform capabilities, group ${page + 1}`} hidden={page !== 0}>
              {capabilities.slice(start, start + capabilityPageSize).map((feature, position) => {
                const index = start + position;
                return (
                  <button key={feature.key} type="button" data-feature={feature.key} aria-controls="feature-detail" aria-pressed={index === 0}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <span><strong>{feature.title}</strong><small>{feature.description}</small></span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
        <article className="feature-detail" id="feature-detail" aria-live="polite">
          <header><Icon href="/assets/icons/ui.svg#icon-spark" />
            <div><h3 id="feature-title">{capabilities[0].title}</h3><p id="feature-subtitle">{capabilities[0].subtitle}</p></div>
          </header>
          <div className="feature-preview">
            {capabilities.map((feature, index) => {
              const [width, height] = feature.imageSize ?? (feature.image ? [692, 406] : [1835, 857]);
              return (
                <img key={feature.key}
                  className={feature.image ? "capability-image" : "capability-placeholder"}
                  data-feature-screenshot={feature.key}
                  src={feature.image || "/assets/images/capabilities-wip.jpg"}
                  alt={feature.alt || "Capability image work in progress"}
                  width={width} height={height} loading="lazy" hidden={index !== 0} />
              );
            })}
          </div>
        </article>
      </div>
    </div>
  </section>;
}

export function WhyTaxVelocity() {
  return <section className="section blue-wash" id="why-tax-velocity">
    <div className="wrap">
      <SectionHeading eyebrow="Why Tax Velocity" title="Built for the Demands of Modern Tax Practices">
        Tax Velocity brings together purpose-built tax technology, data protection, professional expertise, and transparent accountability. Every detail reflects the precision and trust that tax professionals expect.
      </SectionHeading>
      <div className="reference-card-grid trust-grid" data-card-reveal="">{trustCards.map(card => (
        <article key={card.title} className="reference-card"><h3>{card.title}</h3><p>{card.description}</p></article>
      ))}</div>
      <div className="evaluation-strip">
        <h3>Experience a Smarter Way to Manage Tax Workflows</h3>
        <a className="button button-wide" href="#pilot">Start Your Evaluation</a>
      </div>
    </div>
  </section>;
}
