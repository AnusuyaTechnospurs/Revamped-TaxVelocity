import { Cta, Icon } from "@/components/ui";
import { LogoTiles } from "./cards";
import type { Logo } from "@/data/site";

export function Security({ logos }: { logos: readonly Logo[] }) {
  return (
    <section className="section security" id="security" aria-labelledby="security-heading">
      <div className="wrap">
        <div className="security-row">
          <span className="security-icon"><Icon href="/assets/icons/ui.svg?v=20261201#icon-lock" /></span>
          <div className="security-title"><p className="eyebrow">Security &amp; Data Protection</p><h2 id="security-heading">Enterprise-grade<br /> security for your tax data</h2></div>
          <Cta className="button" href="mailto:support@taxvelocity.ai?subject=Tax%20Velocity%20security">Explore Security</Cta>
        </div>
        <ul className="security-logos" role="list" aria-label="Security and privacy marks">
          <LogoTiles logos={logos} width={180} />
        </ul>
      </div>
    </section>
  );
}
