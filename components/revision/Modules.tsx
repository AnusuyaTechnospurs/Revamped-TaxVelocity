"use client";

import { useEffect, useRef, useState } from "react";
import { modules } from "@/data/reference-content";
import { CheckList, SectionHeading } from "./ui";

const slideInterval = 3000;

export function Modules() {
  const [{ index, animate, manual }, setSelection] = useState({ index: 0, animate: false, manual: false });
  const panelRef = useRef<HTMLElement>(null);
  const restartRotation = useRef<() => void>(() => {});

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    function schedule() {
      window.clearTimeout(timer);
      if (!visible || reducedMotion.matches || document.hidden) return;
      timer = window.setTimeout(() => {
        setSelection(current => ({ index: (current.index + 1) % modules.length, animate: true, manual: false }));
        schedule();
      }, slideInterval);
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.2;
      schedule();
    }, { threshold: 0.2 });
    observer.observe(panel);
    reducedMotion.addEventListener("change", schedule);
    document.addEventListener("visibilitychange", schedule);
    restartRotation.current = schedule;

    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
      reducedMotion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    };
  }, []);

  function selectModule(position: number) {
    setSelection(current => position === current.index ? current : { index: position, animate: true, manual: true });
    restartRotation.current();
  }
  const active = modules[index];
  const number = String(index + 1).padStart(2, "0");
  const { artwork } = active;
  const artworkScale = artwork.width / (artwork.width - artwork.leftInset);

  return <section className="section platform-modules" id="platform">
    <div className="wrap">
      <SectionHeading eyebrow="The Platform" title="One Connected Platform. Six Powerful Modules. Greater Control Across Tax Workflows" />
      <div className="module-select" role="group" aria-label="Platform modules">
        {modules.map((item, position) => (
          <button type="button" key={item.short} aria-pressed={position === index} aria-controls="module-panel"
            onClick={() => selectModule(position)}>
            <small>{String(position + 1).padStart(2, "0")}</small>{item.short}
          </button>
        ))}
      </div>
      <article ref={panelRef} className={`module-panel${animate ? " is-sliding" : ""}`} id="module-panel" aria-live={manual ? "polite" : "off"}>
        <div key={`copy-${index}`} className="module-copy">
          <span className="module-number" aria-hidden="true">{number}</span>
          <h3>{active.title}</h3><strong>{active.subtitle}</strong><p>{active.description}</p>
          <CheckList items={active.checks} />
        </div>
        <div key={`visual-${index}`} className="module-visual">
          <img className="module-artwork" src={artwork.src} alt={artwork.alt}
            width={artwork.width} height={artwork.height} loading={animate ? "eager" : "lazy"} style={{ width: `${artworkScale * 100}%` }} />
        </div>
      </article>
    </div>
  </section>;
}
