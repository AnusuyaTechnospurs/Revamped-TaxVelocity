import Link from "next/link";
import { Icon } from "./ui";
import { HeaderInteractions } from "./HeaderInteractions";
import { demoEmail, trialEmail } from "@/data/reference-content";
import { comingSoonPath, navigation, type NavigationItem } from "@/data/navigation";

function Chevron() {
  return <Icon href="/assets/icons/ui.svg#icon-down" />;
}

function MenuItem({ item }: { item: NavigationItem }) {
  if (item.href?.startsWith("mailto:")) return <a href={item.href}>{item.label}</a>;

  return <Link href={item.href ?? comingSoonPath}>
    {item.label}{item.soon && <span className="nav-soon">Soon</span>}
  </Link>;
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
        {navigation.map(item => {
          const panelId = `nav-${item.label.toLowerCase()}`;
          if (!("groups" in item)) return <div key={item.label} className="nav-entry"><MenuItem item={item} /></div>;

          const toggle = (
            <button id={`${panelId}-toggle`} className="nav-dropdown" type="button"
              aria-label={item.href ? `${item.label} submenu` : undefined} aria-expanded="false" aria-controls={panelId}>
              {!item.href && item.label} <Chevron />
            </button>
          );

          return <div key={item.label} className="nav-entry">
            {item.href ? <div className="nav-split"><Link href={item.href}>{item.label}</Link>{toggle}</div> : toggle}
            <div id={panelId} className="nav-mega-panel" aria-labelledby={`${panelId}-toggle`} role="region" hidden>
              {item.groups.map(group => (
                <div key={group.items[0].label} className="nav-mega-group">
                  <h2>{group.heading.href ? <Link href={group.heading.href}>{group.heading.label}</Link> : group.heading.label}</h2>
                  <ul>{group.items.map(link => <li key={link.label}><MenuItem item={link} /></li>)}</ul>
                </div>
              ))}
            </div>
          </div>;
        })}
        <div className="nav-mobile-actions">
          <a className="button button-small" href={demoEmail}>Book a Demo</a>
        </div>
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
