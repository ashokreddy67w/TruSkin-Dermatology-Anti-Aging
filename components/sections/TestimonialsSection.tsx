// components/sections/TestimonialsSection.tsx
import { testimonials, highlightedThemes } from '@/data/testimonials'
import { Star, Quote, ExternalLink } from 'lucide-react'
import { clinic } from '@/data/clinic'
import { Search, FileText, MessageCircle, TrendingUp } from 'lucide-react'

const themeIcons = {
  search: Search,
  clipboard: FileText,
  'message-circle': MessageCircle,
  'trending-up': TrendingUp,
}

export default function TestimonialsSection() {
  const featured = testimonials.slice(0, 3)
  const secondary = testimonials.slice(3, 6)

  return (
    <section
      className="section-pad bg-sand-50"
      aria-labelledby="reviews-heading"
    >
      <div className="container-clinic">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="section-title-block">
            <span className="label-tag mb-3 block">Patient Reviews</span>
            <h2 id="reviews-heading" className="font-display text-neutral-900">
              What Patients Are Saying
            </h2>
            <p>
              Over {clinic.trust.reviewCount} verified reviews on Google.
              A consistent pattern of care, expertise, and results.
            </p>
          </div>

          {/* Rating summary */}
          <div className="flex-shrink-0 bg-white rounded-2xl shadow-card border border-neutral-100 px-6 py-5">
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="font-display text-5xl text-teal-700 font-medium leading-none">
                  {clinic.trust.rating}
                </div>
                <div className="flex mt-1">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <div className="w-px h-12 bg-neutral-200 mx-1" />
              <div>
                <div className="font-semibold text-neutral-700">{clinic.trust.reviewCount}</div>
                <div className="text-xs text-neutral-400">Google Reviews</div>
                <a
                  href="https://g.page/r/YOUR_PLACE_ID/review" // Replace with real link
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-teal-600 hover:text-teal-700 mt-1"
                >
                  View on Google
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Featured testimonials */}
        <div className="grid md:grid-cols-3 gap-5 mb-5">
          {featured.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} featured />
          ))}
        </div>

        {/* Secondary testimonials */}
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {secondary.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>

        {/* Highlighted themes */}
        <div className="bg-white rounded-3xl border border-neutral-100 shadow-card p-8">
          <h3 className="font-display text-2xl text-neutral-800 mb-6 text-center">
            Consistent patterns across all reviews
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlightedThemes.map(({ icon, label, description }) => {
              const Icon = themeIcons[icon as keyof typeof themeIcons] || Search
              return (
                <div key={label} className="text-center">
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5 text-teal-600" />
                  </div>
                  <div className="font-semibold text-neutral-800 text-sm mb-1">{label}</div>
                  <div className="text-neutral-500 text-xs leading-relaxed">{description}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function TestimonialCard({
  testimonial,
  featured = false,
}: {
  testimonial: typeof testimonials[0]
  featured?: boolean
}) {
  return (
    <article
      className={`bg-white rounded-2xl border border-neutral-100 shadow-card p-6 flex flex-col ${
        featured ? 'shadow-card' : ''
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
            <span className="font-display text-teal-700 font-semibold">{testimonial.initial}</span>
          </div>
          <div>
            <div className="font-semibold text-neutral-800 text-sm">{testimonial.name}</div>
            <div className="text-xs text-neutral-400">{testimonial.concern}</div>
          </div>
        </div>
        <Quote className="w-5 h-5 text-teal-200 flex-shrink-0" />
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Text */}
      <p className="text-neutral-600 text-sm leading-relaxed flex-1">
        {testimonial.text}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-neutral-50">
        <span className="text-xs text-neutral-400">{testimonial.date}</span>
        {testimonial.verified && (
          <span className="text-xs text-teal-600 font-medium flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 inline-block" />
            Verified
          </span>
        )}
      </div>
    </article>
  )
}
