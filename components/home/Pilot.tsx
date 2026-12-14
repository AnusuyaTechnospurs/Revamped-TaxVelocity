import { Cta, Icon } from "@/components/ui";
import { demoEmail } from "@/data/reference-content";

export function Pilot({ items }: { items: readonly string[] }) {
  return (
    <section className="section tone pilot" id="pilot">
      <div className="wrap pilot-grid">
        <div className="pilot-media"><img src="/assets/images/evaluate_taxvelocity.png" alt="Four professionals reviewing documents around a conference table" width="700" height="584" loading="lazy" /></div>
        <div>
          <p className="eyebrow">2027 Founding Firms Pilot</p>
          <h2>Evaluate Tax Velocity Before the 2027 Tax Season</h2>
          <p className="eyebrow pilot-label">What to expect</p>
          <ul className="check-list">{items.map(item => <li key={item}><Icon href="/assets/icons/ui.svg#icon-checkmark" /> {item}</li>)}</ul>
          <Cta className="button button-wide" href={demoEmail}>Start Your Evaluation</Cta>
        </div>
      </div>
    </section>
  );
}
