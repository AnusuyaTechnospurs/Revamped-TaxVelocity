"use client";

import { useEffect, useRef, useState } from "react";
import { painPoints } from "@/data/reference-content";

const pageSize = 3;
const formatNumber = (index: number) => String(index + 1).padStart(2, "0");

export function PainPoints() {
  const [pageStart, setPageStart] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const visible = painPoints.slice(pageStart, pageStart + pageSize);

  useEffect(() => {
    const cards = cardsRef.current;
    if (!cards || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        const panel = entry.target as HTMLElement;
        if (entry.intersectionRatio <= 0.05) {
          panel.classList.remove("is-highlighted");
        } else if (entry.intersectionRatio >= 0.5 && !panel.classList.contains("is-highlighted")) {
          panel.style.setProperty("--pain-highlight-delay", `${delay}ms`);
          panel.classList.add("is-highlighted");
          delay += 130;
        }
      }
    }, { threshold: [0.05, 0.5] });

    cards.querySelectorAll(".pain-solution").forEach(panel => observer.observe(panel));
    return () => observer.disconnect();
  }, [pageStart]);

  return <section className="section pain-section" id="bottlenecks" aria-labelledby="pain-heading">
    <div className="wrap pain-grid">
      <div className="pain-intro">
        <p className="eyebrow">Built Around the Real Pain Points Preparers &amp; Reviewers Face</p>
        <h2 id="pain-heading">The Bottlenecks in Tax Preparation Slowing Your Firm Down</h2>
        <p>We interviewed 500+ CPAs and accountants. These are the document processing and workflow problems they told us about and how Tax Velocity solves them.</p>
        <div className="pain-controls">
          <span aria-live="polite">{formatNumber(pageStart)} / {formatNumber(painPoints.length - 1)}</span>
          <div>
            <button type="button" aria-label="Previous problems" aria-controls="pain-cards" disabled={pageStart === 0} onClick={() => setPageStart(pageStart - pageSize)}>‹</button>
            <button type="button" aria-label="Next problems" aria-controls="pain-cards" disabled={pageStart + pageSize >= painPoints.length} onClick={() => setPageStart(pageStart + pageSize)}>›</button>
          </div>
        </div>
      </div>
      <div ref={cardsRef} id="pain-cards" className="pain-cards" aria-live="polite">
        {visible.map((item, position) => {
          const number = formatNumber(pageStart + position);
          return <article className="pain-card" key={item.problem}>
            <div><p className="eyebrow">Problem / {number}</p><h3>{item.problem}</h3><p>{item.issue}</p></div>
            <div className="pain-solution"><p className="eyebrow">Our Solution / {number}</p><h3>{item.solution}</h3><p>{item.response}</p></div>
          </article>;
        })}
      </div>
    </div>
  </section>;
}
