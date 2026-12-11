const rows = [
  ["Efficiency", "Workflow Areas", "data_entry_icon.png", "Manual Processes, More Effort", "Intelligent Workflows, Faster Results"],
  ["Precision", "Data Entry", "verification_icon.png", "Repetitive Manual Entry", "Intelligent Data Extraction"],
  ["Validation", "Field Verification", "field-verification.png", "Manual Field-by-Field Checks", "Consistent Validation", 56],
  ["Centralization", "Document Management", "management_icon.png", "Time Spent Searching Files", "Organized Documents"],
  ["Coordination", "Team Workflows", "team_icon.png", "Slower handoffs and delays", "Clearer, connected workflows"]
] as const;

export function Comparison() {
  return (
    <section className="section blue-wash" id="solutions">
      <div className="wrap">
        <div className="section-heading">
          <p className="eyebrow">Cost of Manual Workflows</p>
          <h2>Your team deserves better than busywork.</h2>
          <p>Manual processes across tax operations take up valuable time and add effort at every stage. Tax Velocity helps reduce this burden with more intelligent workflows.</p>
        </div>
        <div className="comparison">
          <table>
            <thead><tr><th scope="col">Tax Operations</th><th scope="col">Without Tax Velocity</th><th scope="col">With Tax Velocity</th></tr></thead>
            <tbody>{rows.map(([category, title, icon, before, after, iconSize = 112]) => (
              <tr key={title}>
                <th scope="row">
                  <div className="operation"><img src={`/assets/images/${icon}`} alt="" width={iconSize} height={iconSize} loading="lazy" /><span><small>{category}</small>{title}</span></div>
                </th>
                <td>
                  <div className="comparison-result"><img src="/assets/images/without_tax_velocity.png" alt="" width={32} height={32} loading="lazy" /><span>{before}</span></div>
                  <img className="comparison-arrow" src="/assets/images/rightwards_arrow.png" alt="" width={64} height={64} loading="lazy" />
                </td>
                <td>
                  <div className="comparison-result">
                    <svg className="comparison-check" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.5" /><path d="m10.5 16 3.5 3.5 7.5-8" pathLength="1" /></svg>
                    <span>{after}</span>
                  </div>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
