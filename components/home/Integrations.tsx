import { LogoTiles } from "./cards";
import type { Logo } from "@/data/site";

export function Integrations({ logos }: { logos: readonly Logo[] }) {
  return (
    <section className="section stack centered" id="integrations">
      <div className="section-heading"><h2>Fits Your Existing Tax Stack</h2><p>Seamlessly connects with the tools your team already uses.</p></div>
      <div id="stack-carousel" className="stack-viewport" role="region" aria-roledescription="carousel" aria-label="Tax stack logos" tabIndex={0}>
        <ul className="stack-list" role="list"><LogoTiles logos={logos} width={150} /></ul>
      </div>
    </section>
  );
}
