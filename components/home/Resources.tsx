import { ResourceCard } from "./cards";
import type { Resource } from "@/data/site";

export function Resources({ items }: { items: readonly Resource[] }) {
  return (
    <section className="section centered" id="resources">
      <div className="wrap">
        <div className="section-heading resources-heading"><h2>See What Tax Velocity Can Do for Your Firm</h2><p>Choosing tax technology takes more than a promise. Explore real product, supported workflows, sample outputs and review processes.</p></div>
        
        <div className="resources-grid">{items.map(item => <ResourceCard key={item.id} item={item} />)}</div>
        <button className="button button-wide" type="button" data-watch-demo aria-haspopup="dialog">See Tax Velocity in Action</button>
      </div>
    </section>
  );
}
