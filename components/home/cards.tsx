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
    <article>
      <img id={item.id} className="resource-media" src={item.image} alt={item.alt} width={377} height={282} loading="lazy" />
      <h3>{item.title}</h3><p>{item.description}</p>
      <button type="button" className="text-button" data-media={item.id} aria-haspopup="dialog" aria-label={`Learn more about ${item.title}`}>Learn more <Icon href="/assets/icons/ui.svg#icon-arrow" /></button>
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
