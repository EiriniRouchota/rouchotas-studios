import Link from "next/link";
import { reviewConfig } from "../site-config";

export function ReviewSummary({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`rounded-3xl bg-primary-dark text-white shadow-[0_1rem_2.5rem_rgba(25,57,68,0.18)] ${compact ? "p-5" : "p-6 sm:p-8"}`}>
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl border border-accent/60 bg-accent text-primary-dark shadow-lg">
          <span className="block text-2xl font-bold leading-none">{reviewConfig.overallRating.toFixed(2)}</span>
          <span className="mt-1 block text-[9px] font-semibold uppercase tracking-wider">/ 10</span>
        </div>
        <div>
          <div className="mb-1 flex gap-1 text-accent" aria-label="Excellent rating">
            {"★".repeat(5)}
          </div>
          <p className="font-heading text-2xl text-white">Excellent</p>
          <p className="text-sm text-white/70">
            {reviewConfig.reviewCount} reviews on {reviewConfig.platform}
          </p>
        </div>
      </div>
      {!compact && (
        <p className="mt-5 border-t border-white/15 pt-5 text-sm leading-relaxed text-white/70">
          Current rating calculated from the supplied review export, updated {reviewConfig.lastUpdated}.
        </p>
      )}
    </div>
  );
}

export default function GuestReviews() {
  return (
    <section className="bg-white py-20 sm:py-28" aria-labelledby="guest-reviews-heading">
      <div className="page-inset">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow mb-4">Guest reviews</p>
          <h1 id="guest-reviews-heading" className="font-heading text-4xl sm:text-5xl lg:text-6xl mb-5">
            Hospitality guests remember
          </h1>
          <p className="text-body-light leading-relaxed">
            Read selected guest feedback and see the current overall rating from {reviewConfig.platform}.
          </p>
        </div>

        <div className="mx-auto mb-14 max-w-md">
          <ReviewSummary />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {reviewConfig.testimonials.map((testimonial) => (
            <figure key={testimonial.author} className="flex h-full flex-col rounded-2xl border border-primary/10 bg-sand p-6 sm:p-7">
              <div className="mb-5 text-accent" aria-label={`${testimonial.score} out of 10`}>
                {"★".repeat(5)}
              </div>
              <blockquote className="flex-1 font-heading text-2xl leading-snug text-primary-dark">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-primary/10 pt-4 text-sm text-body-light">
                {testimonial.author} · {reviewConfig.platform} · {testimonial.score}/10
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 grid gap-8 rounded-2xl bg-primary-dark p-7 text-white sm:p-10 lg:grid-cols-[1fr_1.5fr] lg:items-center">
          <div>
            <p className="eyebrow mb-3 text-accent">What guests value</p>
            <h2 className="font-heading text-3xl text-white sm:text-4xl">The details that make a stay feel easy</h2>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {reviewConfig.strengths.map((strength) => (
              <li key={strength} className="flex items-center gap-3 text-sm text-white/80">
                <span className="text-accent">✦</span>{strength}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <Link href={reviewConfig.platformUrl} target="_blank" rel="noopener noreferrer" className="button-secondary">
            Read reviews on {reviewConfig.platform}
          </Link>
        </div>
      </div>
    </section>
  );
}
