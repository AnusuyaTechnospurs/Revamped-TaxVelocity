import type { Metric } from "@/data/site";

export function Metrics({ items }: { items: readonly Metric[] }) {
  return (
    <section className="metrics" aria-label="Tax Velocity in numbers">
      <dl className="wrap metrics-grid">{items.map(metric => <div key={metric.label}><dt>{metric.value}</dt><dd>{metric.label}</dd></div>)}</dl>
    </section>
  );
}
