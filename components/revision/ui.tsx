import type { ReactNode } from "react";
import { Icon } from "@/components/ui";
import { demoEmail, trialEmail } from "@/data/reference-content";

export function SectionHeading({ eyebrow, title, children }: { eyebrow?: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

export function CheckList({ items }: { items: readonly string[] }) {
  return <ul className="revision-checks">{items.map(item => (
    <li key={item}><Icon href="/assets/icons/ui.svg#icon-checkmark" /><span>{item}</span></li>
  ))}</ul>;
}

export function WatchDemo() {
  return <button className="hero-demo" type="button" data-watch-demo aria-haspopup="dialog">
    <span className="hero-demo-icon"><Icon href="/assets/icons/ui.svg#icon-play" /></span>
    Watch Product Demo
  </button>;
}

export function PageDialogs() {
  return <>
    <dialog id="site-dialog" aria-label="Screen preview">
      <form method="dialog">
        <button className="icon-button dialog-close" aria-label="Close screen preview">×</button>
      </form>
      <div className="screen-preview-image" />
    </dialog>
    <dialog id="walkthrough-dialog" aria-label="Tax Velocity product demo">
      <form method="dialog">
        <button className="icon-button dialog-close" aria-label="Close product demo">×</button>
      </form>
      <video src="/assets/video/tax-velocity-product-demo.mp4" controls playsInline preload="none" aria-label="Tax Velocity product demo" />
    </dialog>
  </>;
}

export function ClosingCta({ solutions = false }: { solutions?: boolean }) {
  return <section className={solutions ? "section demo closing-cta" : "section demo closing-cta tone"} id="demo">
    <div className="wrap">
      <div className="demo-card">
        <div>
          <p className="eyebrow">{solutions ? "See Tax Velocity in Action" : "Plan Ahead for the 2026 Tax Season"}</p>
          <h2>{solutions ? "Experience a Smarter Way to Prepare and Review Taxes" : "Ready to Eliminate Manual Document Processing?"}</h2>
          <p>{solutions ? "Discover how Tax Velocity automates document processing, simplifies tax preparation, and helps your firm handle more returns with confidence." : "Join 500+ CPA and accounting firms that have automated their document workflows with Tax Velocity. Get started in under 30 minutes, with your first 14 days completely free."}</p>
          <a className="button button-green" href={solutions ? demoEmail : trialEmail}>
            {solutions ? "Book a Demo" : "Start Your Free Trial"} <Icon href="/assets/icons/ui.svg#icon-external" />
          </a>
        </div>
        {solutions ? (
          <div className="demo-media-frame">
            <img className="demo-media" src="/assets/images/solutions-demo.jpg" alt="Tax Velocity product demo on a laptop"
              width={1536} height={1024} loading="lazy" />
          </div>
        ) : (
          <img className="demo-media" src="/assets/images/home-trial.png" alt="A laptop processing tax documents in Tax Velocity"
            width={407} height={334} loading="lazy" />
        )}
      </div>
    </div>
  </section>;
}
