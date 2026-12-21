import Link from "next/link";
import type { FooterGroup } from "@/data/site";
import { demoEmail } from "@/data/reference-content";

const destinations: Record<string, string> = {
  "How It Works": "/#workflow",
  "Compatibility": "/solutions#compatibility",
  "Security": "/#security",
  "FAQs": "/solutions#faq",
  "Book a Demo": demoEmail
};

export function SiteFooter({ groups }: { groups: readonly FooterGroup[] }) {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <Link className="footer-brand" href="/" aria-label="Tax Velocity, home">
            <img src="/assets/images/tax-velocity-logo-white.png" alt="" width={692} height={176} loading="lazy" />
          </Link>
          <p>A more efficient approach to tax preparation and review.</p>
        </div>
        {groups.map(group => <nav key={group.title} aria-label={group.label}>
          <h3>{group.title}</h3>
          {group.links.map(({ label }) => {
            const href = destinations[label];
            if (!href) return <span key={label}>{label}</span>;
            return href.startsWith("mailto:") ? <a key={label} href={href}>{label}</a> : <Link key={label} href={href}>{label}</Link>;
          })}
        </nav>)}
        <div className="footer-contact">
          <h3>Contact</h3>
          <a href="mailto:sales@taxvelocity.ai">sales@taxvelocity.ai</a>
          <a href="mailto:support@taxvelocity.ai">support@taxvelocity.ai</a>
        </div>
      </div>
      <p className="copyright">© 2027 Tax Velocity. All rights reserved.</p>
    </div>
  </footer>;
}
