import type { BusinessConfig } from "@/types/business";
import { SectionHeading } from "@/components/ui/section-heading";

type ReviewsSectionProps = {
  config: BusinessConfig;
};

function renderStars(rating: number) {
  return "*".repeat(rating);
}

export function ReviewsSection({ config }: ReviewsSectionProps) {
  return (
    <section id={config.reviews.id} className="section-shell py-20 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[0.82fr,1.18fr] lg:items-start">
        <div>
          <SectionHeading title={config.reviews.title} subtitle={config.reviews.subtitle} />

          <div className="mt-8 rounded-3xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.16em] text-[#e3c4a5]">{config.reviews.summary.ratingLabel}</p>
            <p className="mt-2 text-4xl font-semibold text-[#fff2e4]">{config.reviews.summary.ratingValue}</p>
            <p className="mt-3 text-sm text-[#dccab9]">{config.reviews.summary.totalReviews}</p>
            <p className="mt-1 text-sm text-[#dccab9]">{config.reviews.summary.sourceLabel}</p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {config.reviews.items.map((review) => (
            <article key={`${review.name}-${review.occasion}`} className="rounded-3xl border border-white/20 bg-white/5 p-6 backdrop-blur-sm transition hover:border-[#f1c79d]">
              <p className="text-lg tracking-[0.24em] text-[#f6cd9f]">{renderStars(review.rating)}</p>
              <p className="mt-3 text-sm leading-relaxed text-[#decbbc]">&ldquo;{review.quote}&rdquo;</p>
              <footer className="mt-5 border-t border-white/15 pt-4">
                <p className="text-base font-semibold text-[#fff2e3]">{review.name}</p>
                <p className="text-xs uppercase tracking-[0.14em] text-[#d8c4b3]">{review.role}</p>
                <p className="mt-2 text-xs text-[#f4c99a]">
                  {config.uiLabels.reviewOccasionLabel}: {review.occasion}
                </p>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
