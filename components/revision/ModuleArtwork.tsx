"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type Zone = readonly [x: number, y: number, width: number, height: number];
type Effect = "layer" | "answer" | "confidence" | "marker" | "risk" | "step" | "line" | "bar" | "kpi" | "lock" | "toggle";
type Detail = readonly [effect: Effect, zone: Zone];

const details: readonly (readonly Detail[])[] = [
  [["layer", [69, 89, 255, 320]], ["layer", [111, 144, 300, 400]], ["layer", [211, 260, 320, 317]]],
  [["answer", [204, 224, 300, 180]], ["confidence", [565, 270, 64, 64]]],
  [["marker", [273, 306, 18, 18]], ["marker", [305, 292, 20, 20]], ["marker", [337, 308, 18, 18]],
    ["marker", [507, 312, 20, 20]], ["marker", [557, 284, 18, 18]], ["risk", [211, 433, 439, 38]]],
  [["line", [129, 134, 344, 4]], ["step", [113, 119, 32, 32]], ["step", [288, 119, 32, 32]], ["step", [456, 119, 32, 32]]],
  [["bar", [111, 346, 21, 77]], ["bar", [145, 326, 21, 97]], ["bar", [180, 290, 21, 133]], ["bar", [214, 336, 21, 87]],
    ["bar", [249, 319, 21, 104]], ["bar", [283, 352, 21, 71]],
    ["kpi", [75, 168, 44, 22]], ["kpi", [237, 168, 66, 22]], ["kpi", [398, 168, 93, 22]]],
  [["lock", [390, 88, 112, 128]], ["toggle", [605, 436, 32, 16]], ["toggle", [605, 476, 32, 16]]],
];

const kpis = [
  { value: 84, decimals: 0, suffix: "%" },
  { value: 92.4, decimals: 1, suffix: "%" },
  { value: 38.2, decimals: 1, prefix: "$", suffix: "K" },
];

interface Artwork {
  src: string;
  alt: string;
  width: number;
  height: number;
  leftInset: number;
}

export function ModuleArtwork({ artwork, index, eager }: { artwork: Artwork; index: number; eager: boolean }) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image || !("IntersectionObserver" in window)) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const counters = frame.querySelectorAll<HTMLElement>(".module-detail-kpi");
    let visible = false;
    let animationFrame = 0;

    function sync() {
      if (!visible || reduced.matches || !image?.complete || !image.naturalWidth) {
        frame?.classList.remove("is-playing");
        cancelAnimationFrame(animationFrame);
        return;
      }
      if (!frame || frame.classList.contains("is-playing")) return;
      frame.classList.add("is-playing");
      if (!counters.length) return;

      const start = performance.now();
      const tick = (timestamp: number) => {
        const progress = Math.min(1, (timestamp - start) / 800);
        counters.forEach((counter, position) => {
          const { value, decimals, prefix = "", suffix } = kpis[position];
          counter.textContent = prefix + (value * progress).toFixed(decimals) + suffix;
        });
        if (progress < 1) animationFrame = requestAnimationFrame(tick);
      };
      animationFrame = requestAnimationFrame(tick);
    }

    const observer = new IntersectionObserver(([entry]) => {
      // These exports include transparent leading space that is cropped by the panel.
      const visibleWidth = (artwork.width - artwork.leftInset) / artwork.width;
      if (entry.intersectionRatio >= visibleWidth * .5) visible = true;
      else if (entry.intersectionRatio < .05) visible = false;
      sync();
    }, { threshold: [.05, ((artwork.width - artwork.leftInset) / artwork.width) * .5] });
    observer.observe(frame);
    image.addEventListener("load", sync);
    reduced.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      image.removeEventListener("load", sync);
      reduced.removeEventListener("change", sync);
      cancelAnimationFrame(animationFrame);
      frame.classList.remove("is-playing");
    };
  }, [artwork]);

  const style = {
    width: `${artwork.width / (artwork.width - artwork.leftInset) * 100}%`,
    "--module-art": `url("${artwork.src}")`,
  } as CSSProperties;

  return <div ref={frameRef} className="module-artwork-frame" data-module={index + 1} style={style}>
    <img ref={imageRef} className="module-artwork" src={artwork.src} alt={artwork.alt}
      width={artwork.width} height={artwork.height} loading={eager ? "eager" : "lazy"} />
    <div className="module-artwork-effects" aria-hidden="true">
      {details[index].map(([effect, [x, y, width, height]], order) => {
        const left = x / artwork.width * 100;
        const top = y / artwork.height * 100;
        const zoneWidth = width / artwork.width * 100;
        const zoneHeight = height / artwork.height * 100;
        const region = {
          "--detail-order": order,
          "--detail-left": `${left}%`,
          "--detail-top": `${top}%`,
          "--detail-width": `${zoneWidth}%`,
          "--detail-height": `${zoneHeight}%`,
          "--detail-clip": `inset(${top}% ${100 - left - zoneWidth}% ${100 - top - zoneHeight}% ${left}%)`,
        } as CSSProperties;
        return <span key={order} className={`module-detail module-detail-${effect}`} style={region}>
          {effect === "confidence" ? <b>92%</b> : null}
        </span>;
      })}
    </div>
  </div>;
}
