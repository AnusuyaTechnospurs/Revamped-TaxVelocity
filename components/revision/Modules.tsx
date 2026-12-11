"use client";

import { useState } from "react";
import { Icon } from "@/components/ui";
import { modules } from "@/data/reference-content";
import { CheckList, SectionHeading } from "./ui";

export function Modules() {
  const [index, setIndex] = useState(0);
  const active = modules[index];
  const number = String(index + 1).padStart(2, "0");

  return <section className="section platform-modules" id="platform">
    <div className="wrap">
      <SectionHeading eyebrow="The Platform" title="One Connected Platform. Six Powerful Modules. Greater Control Across Tax Workflows" />
      <div className="module-select" role="group" aria-label="Platform modules">
        {modules.map((item, position) => (
          <button type="button" key={item.short} aria-pressed={position === index} aria-controls="module-panel"
            onClick={() => setIndex(position)}>
            <small>{String(position + 1).padStart(2, "0")}</small>{item.short}
          </button>
        ))}
      </div>
      <article className="module-panel" id="module-panel" aria-live="polite">
        <div className="module-copy">
          <span className="module-number" aria-hidden="true">{number}</span>
          <h3>{active.title}</h3><strong>{active.subtitle}</strong><p>{active.description}</p>
          <CheckList items={active.checks} />
        </div>
        <div className="module-visual">
          <div className="module-illustration">
            <p><strong>Module {number}</strong><small>{active.short}</small></p>
            <div className="module-paper module-paper-back" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="module-paper module-paper-front" aria-hidden="true"><i /><i /><i /><i /><i /></div>
            <div className="module-result">
              <div className="module-result-head">
                <Icon href="/assets/icons/ui.svg#icon-doc" />
                <strong>{index === 0 ? "Extracted data" : active.short}</strong>
                {index === 0 && <span>12/12 Fields</span>}
              </div>
              <dl>{active.labels.map((label, position) => <div key={label}><dt>{label}</dt><dd>{active.values[position]}</dd></div>)}</dl>
              {index === 0 && <div className="module-tags"><span>W-2 Form</span><span>Tax Year 2023</span></div>}
            </div>
          </div>
        </div>
      </article>
    </div>
  </section>;
}
