import { Icon } from "@/components/ui";
import type { Feature } from "@/data/site";

export function Features({ items }: { items: readonly Feature[] }) {
  return (
    <section className="section tone" id="features">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Tax Velocity helps bring these review activities together</p>
          <h2>Scale Your Tax Volume with Greater Efficiency</h2>
          <p>Preparing a return involves more than calculations. Your team has to examine figures, understand changes, verify supporting information, address questions, and complete compliance checks.</p>
        </div>
        <div className="features-grid">
          <div className="feature-list" aria-label="Product features">{items.map((feature, index) => (
              <button key={feature.key} type="button" data-feature={feature.key} aria-controls="feature-detail" aria-pressed={index === 0}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <span><strong>{feature.title}</strong><small>{feature.description}</small></span>
              </button>
            ))}</div>
          <article className="feature-detail" id="feature-detail" aria-live="polite">
            <header><Icon href="/assets/icons/ui.svg#icon-spark" /><div><h3 id="feature-title">{items[0].title}</h3><p id="feature-subtitle">{items[0].subtitle}</p></div></header>
            <div className="feature-preview" id="feature-preview">{items.map((feature, index) => (
                <img key={feature.key} data-feature-screenshot={feature.key} src={feature.image} alt={feature.alt} width={692} height={406} loading="lazy" decoding="async" hidden={index !== 0} />
              ))}</div>
          </article>
        </div>
      </div>
    </section>
  );
}
