// components/sections/DoctorProfile.tsx
import Link from 'next/link'
import { doctor, clinic } from '@/data/clinic'
import { CheckCircle, ArrowRight, Star } from 'lucide-react'

export default function DoctorProfile() {
  return (
    <section
      className="section-pad bg-sand-50"
      aria-labelledby="doctor-heading"
    >
      <div className="container-clinic">
        <div className="grid lg:grid-cols-2 gap-14 xl:gap-20 items-center">
          {/* Doctor visual */}
          <div className="relative order-last lg:order-first">
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Photo container */}
              <div className="aspect-[4/5] bg-gradient-to-br from-teal-100 to-teal-200 rounded-3xl overflow-hidden relative shadow-elevated">
                {/* Replace with actual photo */}
                {/* <Image src={doctor.photo} alt={doctor.photoAlt} fill className="object-cover object-top" /> */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-teal-600">
                  <div className="w-36 h-36 rounded-full bg-white/50 flex items-center justify-center mb-4 shadow-lg">
                    <span className="font-display text-7xl text-teal-700 font-medium">H</span>
                  </div>
                  <p className="font-display text-xl text-teal-800 font-medium">{doctor.name}</p>
                  <p className="text-teal-600/70 text-sm mt-1">{doctor.credentials}</p>
                  <p className="text-teal-500/50 text-xs mt-4 px-8 text-center">
                    Replace with professional photograph
                  </p>
                </div>

                {/* Decorative corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/10 rounded-bl-3xl" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-teal-600/10 rounded-tr-3xl" />
              </div>

              {/* Credential badge */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-elevated border border-neutral-100 p-4 max-w-[180px]">
                <div className="flex items-center gap-2 mb-2">
                  {[1,2,3,4,5].map(s => (
                    <Star key={s} className="w-3 h-3 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="font-semibold text-neutral-800 text-sm leading-tight">
                  {clinic.trust.rating} / 5.0
                </div>
                <div className="text-xs text-neutral-500 mt-0.5">
                  {clinic.trust.reviewCount} verified reviews
                </div>
              </div>

              {/* Experience badge */}
              <div className="absolute -top-4 -left-4 bg-teal-700 text-white rounded-2xl shadow-teal p-4">
                <div className="font-display text-3xl font-semibold leading-none">
                  {clinic.trust.yearsExperience}
                </div>
                <div className="text-teal-200 text-xs mt-1 leading-tight font-medium">
                  Years<br />Experience
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-7">
            <div>
              <span className="label-tag mb-4 block">Meet the Doctor</span>
              <h2
                id="doctor-heading"
                className="font-display text-4xl md:text-5xl text-neutral-900 mb-4 leading-tight"
              >
                {doctor.name}
              </h2>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-sm bg-teal-50 text-teal-700 border border-teal-100 px-3 py-1 rounded-full font-medium">
                  {doctor.credentials}
                </span>
                {doctor.titles.map((t) => (
                  <span
                    key={t}
                    className="text-sm bg-neutral-100 text-neutral-600 px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-neutral-600 leading-relaxed text-[1.0625rem]">
                {doctor.shortBio}
              </p>
            </div>

            {/* Why patients trust her */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-500 uppercase tracking-widest mb-4">
                What patients say
              </h3>
              <ul className="space-y-3">
                {[
                  'Explains root cause clearly, not just symptoms',
                  'Personalised treatment plans for each patient',
                  'Honest and transparent about expected outcomes',
                  'Takes time during consultations — never rushed',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                    <span className="text-neutral-700 text-sm">{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={clinic.contact.bookingUrl}
                className="btn-primary"
              >
                Book a Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link href="/about" className="btn-secondary">
                About Dr. Ramisetty
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
