// app/services/page.tsx
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { serviceCategories } from '@/data/services'
import { clinic } from '@/data/clinic'
import AppointmentCTA from '@/components/sections/AppointmentCTA'
import ServiceCategoryBlock from '@/components/sections/ServiceCategoryBlock'

export const metadata: Metadata = pageMetadata({
  title: 'Dermatology Services',
  description:
    'Full range of medical, aesthetic, and laser dermatology services at TruSkin Clinic, Madhapur Hyderabad. Acne, pigmentation, laser hair removal, anti-aging, and more.',
  alternates: { canonical: '/services' },
})

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-teal-950 text-white pt-36 pb-20">
        <div className="container-clinic">
          <div className="max-w-2xl">
            <span className="label-tag text-teal-300 mb-4 block">
              Clinical Services
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight">
              Skin Care Rooted in{' '}
              <em className="not-italic text-teal-300">Medical Science</em>
            </h1>
            <p className="text-teal-100/80 text-lg leading-relaxed max-w-xl">
              From everyday skin concerns to complex dermatological conditions and
              advanced aesthetic treatments — all under the expert care of
              Dr. Harika Ramisetty.
            </p>
          </div>
        </div>
      </section>

      {/* Category Blocks */}
      <div className="bg-sand-50">
        {serviceCategories.map((category, index) => (
          <ServiceCategoryBlock
            key={category.id}
            category={category}
            reversed={index % 2 !== 0}
          />
        ))}
      </div>

      {/* Fee Note */}
      <section className="bg-white border-y border-neutral-100 py-8">
        <div className="container-clinic">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-neutral-600 text-sm">
              <strong className="text-neutral-800">Consultation fee:</strong>{' '}
              {clinic.consultationFee} · Payments accepted via credit/debit card,
              UPI, Paytm, and Google Pay.
            </p>
            <p className="text-neutral-500 text-sm">
              Mon – Sat · 3:30 PM – 8:30 PM
            </p>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  )
}
