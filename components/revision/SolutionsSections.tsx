import { Icon } from "@/components/ui";
import { benefits, faq, trialEmail } from "@/data/reference-content";
import { CheckList, SectionHeading, WatchDemo } from "./ui";

export function SolutionsHero() {
  return <section className="section centered solutions-hero" id="top">
    <div className="wrap">
      <p className="eyebrow">Solutions / Tax Velocity</p>
      <h1><span>Eliminate Manual Prep, Automate</span> <span>Financial Documents</span></h1>
      <p>From raw documents to structured, tax-ready outputs, our AI handles the heavy lifting, so your team can focus on what matters</p>
      <WatchDemo />
    </div>
  </section>;
}

export function Benefits() {
  return <section className="section tone benefits" id="benefits">
    <div className="wrap">
      <SectionHeading eyebrow="Tax Velocity Benefits" title="More Returns, Less Rework, Greater Control">
        Give your tax team a more efficient way to prepare and review returns, reduce repetitive work, and manage growing workloads without compromising professional oversight.
      </SectionHeading>
      <div className="reference-card-grid" data-card-reveal="">{benefits.map((item, index) => (
        <article className="reference-card" key={item.title}>
          <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
          <h3>{item.title}</h3><p>{item.description}</p>
        </article>
      ))}</div>
    </div>
  </section>;
}

const sampleRows = [
  { label: "Line 1a: Wages", current: "$142,500", previous: "$138,000", change: "+3.2%" },
  { label: "Line 2b: Taxable Interest", current: "$4,850", previous: "$850", change: "+470%", flag: "Variance" },
  { label: "Line 11: AGI", current: "$138,210", previous: "$131,400", change: "+5.1%" },
  { label: "Line 24: Total Tax", current: "$22,410", previous: "$20,100", change: "+11.5%", flag: "Review" }
];

function ReturnPreview() {
  return <figure className="return-preview" aria-label="Illustrative Form 1040 review workspace">
    <figcaption><Icon href="/assets/icons/ui.svg#icon-menu" /><strong>Taxpayer: Michael Adams (2026)</strong><span className="return-draft">Draft</span><span className="return-autosaved">Auto-saved</span></figcaption>
    <div className="return-shell">
      <div className="return-rail" aria-hidden="true">
        {["home", "document", "team", "chart", "settings"].map(icon => <Icon key={icon} href={`/assets/icons/ui.svg#icon-return-${icon}`} />)}
      </div>
      <div className="return-main">
        <div className="return-tabs"><span>Income</span><span>Deductions</span><span>Credits</span><span>Payments</span></div>
        <table>
          <thead><tr><th scope="col">Line Item</th><th scope="col">Current Year</th><th scope="col">Prior Year</th><th scope="col">Change</th></tr></thead>
          <tbody>{sampleRows.map(row => <tr key={row.label} data-flag={row.flag}>
            <th scope="row">{row.label} {row.flag && <small>{row.flag}</small>}</th>
            <td>{row.current}</td><td>{row.previous}</td><td>{row.change}</td>
          </tr>)}</tbody>
        </table>
        <aside className="return-progress">
          <p>Review progress</p>
          <div><span className="return-status-complete" aria-hidden="true"><Icon href="/assets/icons/ui.svg#icon-checkmark" /></span><strong>Preparer<small>Completed 03/12</small></strong></div>
          <div><span className="return-status-pending" aria-hidden="true" /><strong>Reviewer<small>Pending sign-off</small></strong></div>
        </aside>
      </div>
    </div>
  </figure>;
}

export function IndividualReturns() {
  return <section className="section individual-returns" id="compatibility">
    <div className="wrap return-grid">
      <div className="return-copy">
        <p className="eyebrow">Individual Tax Returns · Form 1040</p>
        <h2>A More Efficient Way to Prepare and Review 1040 Returns</h2>
        <p>From OCR-powered data extraction and automated calculations to flagged differences and year-over-year comparisons, Tax Velocity helps streamline Form 1040 preparation while keeping CPAs in control.</p>
        <CheckList items={["OCR-powered extraction", "Year-over-year comparison", "Reviewer sign-off workflow"]} />
        <a className="button" href={trialEmail}>Start Your Free Trial</a>
      </div>
      <ReturnPreview />
    </div>
  </section>;
}

export function FrequentlyAskedQuestions() {
  return <section className="section tone reference-faq" id="faq">
    <div className="wrap">
      <SectionHeading title="Frequently Asked Questions" />
      <div>{faq.map(([question, answer], index) => (
        <details key={question} name="solutions-faq" open={index === 0}>
          <summary><span>{index + 1}. {question}</span><span aria-hidden="true" /></summary>
          <p>{answer}</p>
        </details>
      ))}</div>
    </div>
  </section>;
}
