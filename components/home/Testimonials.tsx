import { ReviewCard } from "./cards";
import { publishTestimonials, type ReviewPage } from "@/data/site";

export function Testimonials({ pages }: { pages: readonly ReviewPage[] }) {
  if (!publishTestimonials || pages.length === 0) return null;

  return (
    <section className="section" id="testimonials">
      <div className="wrap">
        <div className="section-heading"><p className="eyebrow">Trusted by CPA &amp; Accounting Firms</p><h2>What Tax Professionals Say</h2><p>Real outcomes from real firms measured in hours saved, errors eliminated, and capacity recovered.</p></div>
        <div className="testimonials-carousel" aria-label="Customer feedback" aria-roledescription="carousel" role="region">
          <div id="testimonial-pages">{pages.map((page, index) => (
              <div key={page[0].name} className="testimonials-grid" data-testimonial-page="" hidden={index !== 0}>
                {page.map(review => <ReviewCard key={review.name} review={review} />)}
              </div>
            ))}</div>
          <div className="preview-dots" data-preview-controls="" hidden />
        </div>
      </div>
    </section>
  );
}
