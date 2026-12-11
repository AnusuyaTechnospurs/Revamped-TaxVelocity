import { Cta } from "@/components/ui";
import type { TaxForm } from "@/data/site";

export function Compatibility({ items }: { items: readonly TaxForm[] }) {
  return (
    <section className="section tone" id="compatibility">
      <div className="wrap compatibility-grid">
        <div className="compatibility-copy">
          <h2>Know What Tax Velocity Supports</h2>
          <p>Your firm shouldn&apos;t have to change its existing processes to evaluate a new tax technology. Explore supported return types and workflow capabilities before getting started.</p>
        </div>
        <div className="compatibility-forms">
          <ul className="form-grid" aria-label="Tax forms">{items.map(form => <li key={form.number}><small>Form</small><strong>{form.number}</strong><span>{form.label}<br />Return</span></li>)}</ul>
          <Cta className="button" href="#demo">Discuss Compatibility</Cta>
        </div>
      </div>
    </section>
  );
}
