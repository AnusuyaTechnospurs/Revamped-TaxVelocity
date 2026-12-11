import { Cta, Icon } from "@/components/ui";

export function Demo() {
  return (
    <section className="section demo" id="demo">
      <div className="wrap">
        <div className="demo-card">
          <div>
            <p className="eyebrow">Plan for the 2027 tax season</p>
            <h2>See Whether Tax Velocity Fits Your 2027 Tax Workflow</h2>
            <p>Book a demo tailored to your return volume, current tax software, and workflow requirements.</p>
            <Cta className="button button-green" href="mailto:sales@taxvelocity.ai?subject=Tax%20Velocity%2020-minute%20demo">Book My 20-Minute Demo <Icon href="/assets/icons/ui.svg#icon-external" /></Cta>
            <small>No taxpayer documents required. Just a conversation about your workflow and requirements.</small>
          </div>
          <img className="demo-media" src="/assets/images/financial_documents.png" alt="Tax documents, coffee cups, and a laptop on a desk" width="499" height="398" loading="lazy" />
        </div>
        <p className="privacy-note">Privacy note: We use your information to respond to your request and arrange a product demonstration. Please do not send taxpayer information or client tax documents when requesting a demo.</p>
      </div>
    </section>
  );
}
