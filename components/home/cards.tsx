import type { CSSProperties } from "react";
import { Icon } from "@/components/ui";
import type { HeroStat, Logo, Resource, Review } from "@/data/site";

export function HeroStatCard({ stat }: { stat: HeroStat }) {
  return (
    <li className="hero-stat">
      <div className="hero-stat-face">
        <span className="hero-stat-icon"><Icon href={stat.icon} /></span>
        <div className="hero-stat-copy"><strong>{stat.title}</strong><small>{stat.description}</small></div>
        <span className="hero-stat-value">{stat.value}</span>
      </div>
    </li>
  );
}

export function LogoTiles({ logos, width }: { logos: readonly Logo[]; width: number }) {
  return logos.map(logo => (
    <li key={logo.src}><img src={logo.src} alt={logo.alt} width={width} height={100} loading="lazy" /></li>
  ));
}

export function ResourceCard({ item }: { item: Resource }) {
  return (
    <article data-preview-carousel="">
      <div id={item.id} className="asset-slot resource-media" data-asset={item.image} style={{ "--asset-ratio": "377 / 282" } as CSSProperties}>
        <span className="asset-label">{item.label}</span>
        <img data-preview-slide="" src={item.image} alt={item.alt} width={377} height={282} loading="lazy" />
        {item.tones.map((tone, index) => (
          <div key={tone} data-preview-slide="" data-preview-tone={tone} hidden>Placeholder {index + 1}</div>
        ))}
      </div>
      <div className="preview-dots" data-preview-controls="" hidden />
      <h3>{item.title}</h3><p>{item.description}</p>
      <button type="button" className="text-button" data-image={item.title} data-media={item.id}>View Screens <Icon href="/assets/icons/ui.svg#icon-arrow" /></button>
    </article>
  );
}

export function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="testimonial">
      <div className="stars" aria-label="5 out of 5 stars">{review.stars}</div>
      <blockquote>{review.quote}</blockquote>
      <figcaption><span className="avatar" aria-hidden="true">{review.initials}</span><div><strong>{review.name}</strong><small>{review.role}</small></div></figcaption>
    </figure>
  );
}
