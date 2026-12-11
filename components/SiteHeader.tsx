import Link from "next/link";
import { Icon } from "./ui";
import { HeaderInteractions } from "./HeaderInteractions";
import { demoEmail, trialEmail } from "@/data/reference-content";

function Chevron() {
  return <Icon href="/assets/icons/ui.svg#icon-down" />;
}

export function SiteHeader() {
  return <>
    <header className="site-header reference-header">
      <Link className="brand" href="/" aria-label="Tax Velocity, home">
        <img src="/assets/images/TaxVelocity_Logo.png" alt="" width={195} height={60} loading="eager" fetchPriority="high" />
      </Link>
      <button className="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-controls="navigation" aria-expanded="false">
        <Icon href="/assets/icons/ui.svg#icon-menu" />
      </button>
      <nav id="navigation" className="navigation" aria-label="Main navigation">
        <button className="nav-dropdown" type="button" disabled>Solutions <Chevron /></button>
        <Link className="nav-dropdown" href="/#integrations">Integrations <Chevron /></Link>
        <span>Pricing</span>
        <Link className="nav-dropdown" href="/#resources">Resources <Chevron /></Link>
        <button className="nav-dropdown" type="button" disabled>Company <Chevron /></button>
      </nav>
      <div className="header-actions">
        <a className="button button-small header-demo" href={demoEmail}>Book a Demo</a>
        <a className="button button-small header-trial" href={trialEmail}>Start Free Trial</a>
        <button className="icon-button header-profile" type="button" aria-label="Account access unavailable" disabled>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" /><path d="M5.5 20v-1a6.5 6.5 0 0 1 13 0v1" /></svg>
        </button>
        <button className="icon-button theme-toggle" type="button" aria-label="Dark mode" aria-pressed="false">
          <img className="moon-image" src="/assets/images/moon_icon.png" alt="" width={20} height={20} loading="eager" />
        </button>
      </div>
    </header>
    <HeaderInteractions />
  </>;
}
