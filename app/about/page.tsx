// app/about/page.tsx
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { doctor, clinic } from '@/data/clinic'
import AppointmentCTA from '@/components/sections/AppointmentCTA'
import { CheckCircle, Award, Clock, Users } from 'lucide-react'

export const metadata: Metadata = pageMetadata({
  title: 'About Dr. Harika Ramisetty',
  description:
    'Learn about Dr. Harika Ramisetty MBBS DDVL — a board-certified dermatologist with 17+ years of experience in medical and aesthetic dermatology at TruSkin Clinic, Hyderabad.',
  alternates: { canonical: '/about' },
})

export default function AboutPage() {
  const stats = [
    { icon: Clock, value: '17+', label: 'Years Experience' },
    { icon: Users, value: clinic.trust.reviewCount, label: `${clinic.trust.reviewPlatform} Reviews` },
    { icon: Award, value: clinic.trust.rating + '★', label: 'Average Rating' },
  ]

  return (
    <>
      {/* Header */}
      <section className="bg-teal-950 text-white pt-36 pb-20">
        <div className="container-clinic">
          <span className="label-tag text-teal-300 mb-4 block">About the Doctor</span>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-4">
            {doctor.name}
          </h1>
          <p className="text-teal-200 text-lg">{doctor.credentials}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {doctor.titles.map((t) => (
              <span
                key={t}
                className="text-xs font-medium bg-teal-800/50 text-teal-200 px-3 py-1 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="section-pad bg-white">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-5 gap-16">
            {/* Doctor photo */}
            <div className="lg:col-span-2">
              <div className="aspect-[3/4] bg-gradient-to-br from-teal-50 to-teal-100 rounded-2xl overflow-hidden relative">
                <div className="absolute inset-0 flex items-center justify-center text-teal-300">
                  {/* Replace with next/image when real photo is available */}
                  <div className="text-center p-8">
                    <div className="w-32 h-32 rounded-full bg-teal-200 mx-auto mb-4 flex items-center justify-center">
                      <span className="font-display text-5xl text-teal-700">H</span>
                    </div>
                    <p className="text-teal-600 text-sm font-medium">Dr. Harika Ramisetty</p>
                    <p className="text-teal-500 text-xs mt-1">MBBS, DDVL</p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="text-center p-4 bg-sand-50 rounded-xl">
                    <Icon className="w-5 h-5 text-teal-600 mx-auto mb-2" />
                    <div className="font-display text-2xl text-teal-800 font-semibold">{value}</div>
                    <div className="text-xs text-neutral-500 mt-0.5 leading-tight">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-3 space-y-8">
              <div>
                <h2 className="font-display text-3xl md:text-4xl text-neutral-900 mb-6">
                  Evidence-based dermatology,{' '}
                  <em className="not-italic text-teal-700">personalised for you</em>
                </h2>
                <div className="prose prose-neutral max-w-none space-y-4 text-neutral-700">
                  <p>
                    Dr. Harika Ramisetty is a board-certified dermatologist and cosmetologist with
                    over 17 years of clinical experience in medical and aesthetic dermatology. Her
                    practice is built on a single principle: understand the root cause before
                    recommending treatment.
                  </p>
                  <p>
                    Holding an MBBS degree and a Diploma in Dermatology, Venereology & Leprosy
                    (DDVL), she has developed deep expertise in laser-based treatments, anti-aging
                    dermatology, scar and pigmentation management, and the full spectrum of medical
                    skin conditions.
                  </p>
                  <p>
                    At TruSkin, consultations are never hurried. Dr. Ramisetty takes time to
                    understand each patient's skin history, lifestyle, and goals — and communicates
                    treatment plans clearly, without jargon. Patients consistently describe her
                    approach as thorough, transparent, and genuinely effective.
                  </p>
                </div>
              </div>

              {/* Specialisations */}
              <div>
                <h3 className="font-sans text-sm font-semibold text-neutral-500 uppercase tracking-widest mb-4">
                  Areas of Specialisation
                </h3>
                <ul className="space-y-2">
                  {doctor.specialisations.map((s) => (
                    <li key={s} className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      <span className="text-neutral-700">{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Philosophy callout */}
              <blockquote className="border-l-2 border-teal-400 pl-6 py-2">
                <p className="font-display text-2xl text-teal-900 italic leading-relaxed">
                  "Every patient's skin is different. I believe in understanding the person
                  before treating the skin."
                </p>
                <footer className="mt-3 text-sm text-neutral-500 font-sans not-italic">
                  — Dr. Harika Ramisetty
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  )
}
