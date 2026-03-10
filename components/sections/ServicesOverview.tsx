// components/sections/ServicesOverview.tsx
import Link from 'next/link'
import { serviceCategories } from '@/data/services'
import { ArrowRight, Stethoscope, Sparkles, Zap } from 'lucide-react'

const categoryIcons = {
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  zap: Zap,
}

const categoryColors = {
  medical:   { bg: 'bg-teal-50',   border: 'border-teal-100',   icon: 'text-teal-600',   tag: 'bg-teal-100 text-teal-700',   hover: 'hover:border-teal-300' },
  aesthetic: { bg: 'bg-sage-50',   border: 'border-sage-100',   icon: 'text-sage-600',   tag: 'bg-sage-100 text-sage-700',   hover: 'hover:border-sage-300' },
  laser:     { bg: 'bg-sand-50',   border: 'border-sand-200',   icon: 'text-sand-600',   tag: 'bg-sand-100 text-sand-700',   hover: 'hover:border-sand-400' },
}

export default function ServicesOverview() {
  return (
    <section
      className="section-pad bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-clinic">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="section-title-block">
            <span className="label-tag mb-3 block">Clinical Services</span>
            <h2 id="services-heading" className="font-display text-neutral-900">
              Comprehensive Skin Care,{' '}
              <em className="not-italic text-teal-700">One Expert</em>
            </h2>
            <p>
              From everyday skin concerns to complex conditions and advanced aesthetic
              procedures — all under direct consultant care.
            </p>
          </div>
          <Link href="/services" className="btn-ghost flex-shrink-0 group">
            View all services
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Category cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {serviceCategories.map((category) => {
            const Icon = categoryIcons[category.icon as keyof typeof categoryIcons] || Stethoscope
            const colors = categoryColors[category.id as keyof typeof categoryColors] || categoryColors.medical

            return (
              <div
                key={category.id}
                className={`card-clinical border ${colors.border} ${colors.hover} transition-all duration-300 overflow-hidden group`}
              >
                {/* Card header */}
                <div className={`p-6 pb-5 ${colors.bg}`}>
                  <div className={`w-11 h-11 rounded-xl bg-white/70 flex items-center justify-center mb-4 shadow-sm`}>
                    <Icon className={`w-5 h-5 ${colors.icon}`} />
                  </div>
                  <h3 className="font-display text-2xl text-neutral-900 mb-2">
                    {category.title}
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    {category.description}
                  </p>
                </div>

                {/* Service list */}
                <div className="p-6 pt-5 space-y-2">
                  {category.services.slice(0, 4).map((service) => (
                    <div key={service.id} className="flex items-center justify-between gap-3 group/item">
                      <span className="text-sm text-neutral-700 leading-tight">
                        {service.name}
                      </span>
                      {service.popular && (
                        <span className={`text-2xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${colors.tag}`}>
                          Popular
                        </span>
                      )}
                    </div>
                  ))}
                  {category.services.length > 4 && (
                    <p className="text-xs text-neutral-400 pt-1">
                      +{category.services.length - 4} more treatments
                    </p>
                  )}
                </div>

                {/* Card footer */}
                <div className="px-6 pb-6">
                  <Link
                    href={`/services#${category.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-800 group-hover:gap-3 transition-all"
                  >
                    View treatments
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom disclaimer */}
        <div className="border-t border-neutral-100 pt-6">
          <p className="text-sm text-neutral-400 text-center max-w-2xl mx-auto">
            All treatments are administered by Dr. Harika Ramisetty (MBBS, DDVL) or under
            direct medical supervision. Consultation required before any procedure.
          </p>
        </div>
      </div>
    </section>
  )
}
