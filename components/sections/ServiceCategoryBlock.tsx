// components/sections/ServiceCategoryBlock.tsx
import type { ServiceCategory } from '@/data/services'
import { CheckCircle, Stethoscope, Sparkles, Zap } from 'lucide-react'
import { clinic } from '@/data/clinic'

const categoryIcons = {
  stethoscope: Stethoscope,
  sparkles:    Sparkles,
  zap:         Zap,
}

const accentMap = {
  teal: {
    bg:     'bg-teal-50',
    border: 'border-teal-100',
    icon:   'text-teal-700',
    iconBg: 'bg-teal-100',
    badge:  'bg-teal-100 text-teal-700',
    check:  'text-teal-600',
    label:  'bg-teal-700 text-white',
  },
  sage: {
    bg:     'bg-sage-50',
    border: 'border-sage-200',
    icon:   'text-sage-700',
    iconBg: 'bg-sage-100',
    badge:  'bg-sage-100 text-sage-700',
    check:  'text-sage-600',
    label:  'bg-sage-700 text-white',
  },
  sand: {
    bg:     'bg-sand-50',
    border: 'border-sand-200',
    icon:   'text-sand-700',
    iconBg: 'bg-sand-100',
    badge:  'bg-sand-100 text-sand-700',
    check:  'text-teal-600',
    label:  'bg-sand-600 text-white',
  },
} as const

interface ServiceCategoryBlockProps {
  category: ServiceCategory
  reversed?: boolean
}

export default function ServiceCategoryBlock({
  category,
  reversed = false,
}: ServiceCategoryBlockProps) {
  const Icon = categoryIcons[category.icon as keyof typeof categoryIcons] || Stethoscope
  const colors = accentMap[category.accent as keyof typeof accentMap] || accentMap.teal

  return (
    <section
      id={category.id}
      className="section-pad border-b border-neutral-100 last:border-none"
      aria-labelledby={`${category.id}-heading`}
    >
      <div className="container-clinic">
        <div
          className={`grid lg:grid-cols-5 gap-12 lg:gap-16 items-start ${
            reversed ? 'direction-rtl' : ''
          }`}
        >
          {/* Category info */}
          <div className={`lg:col-span-2 ${reversed ? 'lg:order-last' : ''}`}>
            <div
              className={`inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded-full mb-5 ${colors.label}`}
            >
              <Icon className="w-3.5 h-3.5" />
              {category.label}
            </div>

            <h2
              id={`${category.id}-heading`}
              className="font-display text-3xl md:text-4xl text-neutral-900 mb-4"
            >
              {category.title}
            </h2>

            <p className="text-neutral-600 leading-relaxed mb-6">
              {category.description}
            </p>

            {/* Category CTA */}
            <a href={clinic.contact.bookingUrl} className="btn-primary">
              Book Consultation · {clinic.consultationFee}
            </a>

            {/* Treating note */}
            <p className="text-xs text-neutral-400 mt-4">
              All treatments by Dr. Harika Ramisetty (MBBS, DDVL)
            </p>
          </div>

          {/* Service list */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {category.services.map((service) => (
              <div
                key={service.id}
                className={`rounded-2xl p-5 border ${colors.bg} ${colors.border} hover:shadow-card transition-all duration-200 relative`}
              >
                {service.popular && (
                  <span
                    className={`absolute top-3 right-3 text-2xs font-semibold px-2 py-0.5 rounded-full ${colors.badge}`}
                  >
                    Popular
                  </span>
                )}
                <div className="flex items-start gap-3">
                  <CheckCircle className={`w-5 h-5 ${colors.check} flex-shrink-0 mt-0.5`} />
                  <div>
                    <h3 className="font-semibold text-neutral-800 text-sm mb-1.5 pr-12">
                      {service.name}
                    </h3>
                    <p className="text-neutral-600 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
