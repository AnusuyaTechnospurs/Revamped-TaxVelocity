import { WatchDemo } from "@/components/revision/ui";
import { HeroStatCard } from "./cards";
import type { HeroStat } from "@/data/site";

export function Hero({ stats }: { stats: readonly HeroStat[] }) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title" data-motion="lower-arc">
      <div className="hero-layout">
        <div className="hero-rings" aria-hidden="true">
          <i /><i className="hero-orbit hero-orbit-outer" /><i /><i className="hero-orbit hero-orbit-inner" /><i />
        </div>
        <div className="hero-content">
          <p className="hero-badge">
            <span className="hero-badge-star" aria-hidden="true">★</span> Designed exclusively for CPA Professionals
          </p>
          <h1 id="hero-title">From raw documents to<br /><span>tax-ready files in minutes,</span><br />not days</h1>
          <p className="hero-summary">Accelerate business growth with intelligent<br className="hero-summary-break-compact" /> automation<br className="hero-summary-break-wide" /> and streamlined workflows.</p>
          <WatchDemo />
        </div>
        <ul className="hero-stats" role="list" aria-label="Tax Velocity at a glance">{stats.map(stat => <HeroStatCard key={stat.title} stat={stat} />)}</ul>
      </div>
    </section>
  );
}
