import { Cta, Icon } from "@/components/ui";

export function ProductIntro() {
  return (
    <section className="section intro tone" id="platform">
      <div className="wrap intro-grid">
        <div className="intro-copy">
          <p className="eyebrow eyebrow-pill">AI-powered tax preparation with CPA review built in</p>
          <h2><span>Smart</span> Tax Preparation with Flagged Differences and <span>Intelligent Review</span></h2>
          <p>Tax Velocity’s smart prep agent uses your inputs to calculate and prepare tax returns. CPAs can review every line, examine flagged differences, verify supporting information, make adjustments, and sign off with every action captured in an audit trail.</p>
          <Cta className="button intro-demo" href="#demo">Book a 20-Minute Demo</Cta>
        </div>
        <div className="prep-visual" aria-label="Sample preparation and review dashboard">
          <div className="prep-window">
            <div className="prep-sidebar" aria-hidden="true"><b /><Icon href="/assets/icons/ui.svg#icon-doc" /><Icon href="/assets/icons/ui.svg#icon-people" /><Icon href="/assets/icons/ui.svg#icon-shield" /></div>
            <div className="prep-body">
              <h3>Preparation &amp; Review</h3>
              <button className="prep-review-action" type="button" disabled aria-hidden="true">Review</button>
              <dl className="prep-stats">
                <div><dt>Processed</dt><dd>2,840</dd></div>
                <div><dt>Ready</dt><dd>186</dd></div>
                <div><dt>Attention</dt><dd>12</dd></div>
              </dl>
              <ul className="prep-files">
                <li><span className="file-icon orange">PDF</span><div><strong>W-2_Johnson_2025.pdf</strong><small>Income Document</small></div><span className="status green">Validated</span></li>
                <li><span className="file-icon blue">PDF</span><div><strong>1099-NEC_Smith.pdf</strong><small>Non-employee Comp</small></div><span className="status blue">Review</span></li>
                <li><span className="file-icon purple">IMG</span><div><strong>K-1_Alpha_Partners.png</strong><small>Schedule K-1</small></div><span className="status red">Flagged</span></li>
              </ul>
            </div>
          </div>
          <div className="prep-float review-float"><img src="/assets/images/cpa_review_card.png" alt="" width="40" height="40" loading="lazy" /><div><strong>CPA Review</strong><small>Professional oversight</small></div></div>
          <div className="prep-float audit-float"><img src="/assets/images/clock_icon.png" alt="" width="80" height="80" loading="lazy" /><div><strong>Audit Trail</strong><small>Every action captured</small></div></div>
        </div>
      </div>
    </section>
  );
}
