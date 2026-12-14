import { Cta, Icon } from "@/components/ui";

export function ProductTour() {
  return (
    <section className="section tone" id="product-tour">
      <div className="wrap centered">
        <div className="section-heading">
          <h2>See Tax Velocity in Action</h2>
          <p>Follow a sample return from smart prep to CPA sign-off.</p>
        </div>
        <div className="video-bezel">
          <figure className="video-bezel-inner" aria-labelledby="product-video-title">
            <figcaption className="video-bezel-header">
              <span className="video-window-dots" aria-hidden="true"><i /><i /><i /></span>
              <span id="product-video-title">TaxVelocity — Interactive Product Tour &amp; Workflow Demo</span>
              <span className="video-status"><span className="video-status-dot" aria-hidden="true" />Video</span>
              <span className="video-duration">02:14</span>
            </figcaption>
            <div className="video-placeholder">
              <div className="video-preview" aria-hidden="true" inert>
                <dl className="video-preview-stats">
                  <div><dt>Fields extracted</dt><dd><strong>47 fields</strong> <small className="video-preview-ready">↗ 100% complete</small></dd></div>
                  <div><dt>Anomalies detected</dt><dd><strong className="video-preview-warning">2 flagged</strong> <small>Auto-routed for review</small></dd></div>
                  <div><dt>Professional review</dt><dd><strong>CPA Review</strong> <small className="video-preview-badge video-preview-review">Review Ready</small></dd></div>
                </dl>
                <table className="video-preview-table">
                  <thead><tr><th>Document name</th><th>Document type</th><th>Confidence</th><th>Extraction status</th><th>Destination</th></tr></thead>
                  <tbody>
                    <tr><th>W-2_AcmeCorp_CEO.pdf</th><td><span className="video-preview-badge">Form W-2</span></td><td className="video-preview-ready">● 99.9%</td><td className="video-preview-ready">✓ Ready to export</td><td>Lacerte / Box 1</td></tr>
                    <tr><th>1099-INT_GoldmanSachs_2025.pdf</th><td><span className="video-preview-badge">1099-INT</span></td><td className="video-preview-ready">● 99.8%</td><td className="video-preview-ready">✓ Ready to export</td><td>CCH / Schedule B</td></tr>
                    <tr><th>Schedule_K1_RidgeCapital_Ptnr.pdf</th><td><span className="video-preview-badge video-preview-flag">Form 1065 K-1</span></td><td className="video-preview-warning">● 92.4%</td><td><span className="video-preview-badge video-preview-flag">Review required: Box 20</span></td><td>UltraTax CS / K-1</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="video-prompt">
                <button className="video-play" type="button" disabled>
                  <span className="video-play-icon"><Icon href="/assets/icons/ui.svg#icon-play" /></span>
                  <span className="video-play-label"><span className="video-status-dot" aria-hidden="true" />Watch the Product Walkthrough</span>
                </button>
                <p>AI Preparation → CPA Review → Audit Trail → Sign-off</p>
              </div>
            </div>
            <div className="video-bezel-footer">
              <span className="video-footer-play" aria-hidden="true"><Icon href="/assets/icons/ui.svg#icon-play" /></span>
              <span>Full Platform Walkthrough</span>
              <span className="video-quality">• 1080p 60fps</span>
              <span className="video-duration"><strong>0:00</strong> / 2:14</span>
            </div>
          </figure>
        </div>
        <Cta className="button" href="#demo">Book a Live Demo</Cta>
      </div>
    </section>
  );
}
