// components/sections/HeroSection.tsx
import Link from 'next/link'
import { clinic, doctor } from '@/data/clinic'
import Image from "next/image";
import { Phone, ArrowRight, Star, MapPin, Calendar } from 'lucide-react'

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden bg-teal-950"
      aria-labelledby="hero-heading"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-teal-800/20 blur-3xl translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-700/10 blur-3xl pointer-events-none" />

      <div className="container-clinic relative z-10 pt-32 md:pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left – Copy */}
          <div className="space-y-8 animate-fade-up">
            {/* Location badge */}
            <div className="inline-flex items-center gap-2 bg-teal-800/50 border border-teal-700/50 text-teal-300 text-xs font-medium px-4 py-2 rounded-full">
              <MapPin className="w-3.5 h-3.5" />
              Kavuri Hills, Madhapur · Hyderabad
            </div>

            {/* Heading */}
            <div>
              <h1
                id="hero-heading"
                className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.08] tracking-tight"
              >
                Expert Skin Care
                <br />
                <em className="not-italic text-teal-300">Grounded in</em>
                <br />
                Medicine
              </h1>
              <p className="mt-6 text-teal-100/75 text-lg leading-relaxed max-w-lg">
                Doctor-led dermatology and aesthetic treatments, delivered by{' '}
                <strong className="text-teal-200 font-medium">{doctor.name}</strong>
                {' '}with over {doctor.experience} of clinical expertise.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href={clinic.contact.bookingUrl}
                className="inline-flex items-center justify-center gap-2.5 bg-white text-teal-800 hover:bg-teal-50 text-sm font-semibold px-7 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                Book Consultation · {clinic.consultationFee}
              </a>
              <a
                href={`tel:${clinic.contact.phone}`}
                className="inline-flex items-center justify-center gap-2.5 border border-teal-500/50 text-teal-200 hover:bg-teal-800/50 hover:border-teal-400 text-sm font-medium px-7 py-4 rounded-full transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                {clinic.contact.phone}
              </a>
            </div>

            {/* Mini trust bar */}
            <div className="flex flex-wrap gap-6 pt-2">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="text-white font-semibold">{clinic.trust.rating}</span>
                <span className="text-teal-300/70 text-sm">({clinic.trust.reviewCount} reviews)</span>
              </div>
              <div className="text-teal-200/60 text-sm">
                {clinic.trust.yearsExperience} years experience
              </div>
            </div>
          </div>

          {/* Right – Doctor card */}
          <div className="relative animate-fade-up" style={{ animationDelay: '150ms' }}>
            {/* Large doctor card */}
            <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 overflow-hidden">
              {/* Card background texture */}
              <div className="absolute inset-0 bg-gradient-to-br from-teal-800/30 to-transparent pointer-events-none rounded-3xl" />

              {/* Doctor photo placeholder */}
              <div className="relative">
                <div className="aspect-[3/4] bg-gradient-to-b from-teal-700/30 to-teal-900/50 rounded-2xl overflow-hidden flex items-end">
                  {/* Replace this div with: <Image src={doctor.photo} alt={doctor.photoAlt} fill className="object-cover" /> */}


                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-teal-400/40 mx-auto">
                        <Image
                          src="/images/dr-harika.jpg"
                          alt="Dr Harika Ramisetty Dermatologist"
                          fill
                          className="object-cover"
                        />
                      </div>

                      <p className="mt-4 text-sm text-teal-200 font-medium">
                        Dr. Harika Ramisetty
                      </p>

                      <p className="text-xs text-teal-300/70">
                        Dermatologist • Cosmetologist
                      </p>
                    </div>
                  </div>
                  {/* Doctor info overlay */}
                  <div className="relative z-10 w-full bg-gradient-to-t from-teal-950 via-teal-950/80 to-transparent p-6 pt-16">
                    <div className="flex items-start gap-1 mb-1">
                      {doctor.titles.map((t, i) => (
                        <span key={t} className="text-xs text-teal-300 font-medium">
                          {t}{i < doctor.titles.length - 1 ? ' · ' : ''}
                        </span>
                      ))}
                    </div>
                    <h2 className="font-display text-2xl text-white">{doctor.name}</h2>
                    <p className="text-teal-400 text-sm">{doctor.credentials}</p>
                  </div>
                </div>

                {/* Floating credential badge */}
                <div className="absolute -top-3 -right-3 bg-white rounded-2xl shadow-elevated p-3 border border-neutral-100">
                  <div className="text-center min-w-[72px]">
                    <div className="font-display text-2xl font-semibold text-teal-700 leading-none">
                      {clinic.trust.yearsExperience}
                    </div>
                    <div className="text-2xs text-neutral-500 font-medium mt-0.5 leading-tight">
                      Years<br />Experience
                    </div>
                  </div>
                </div>

                {/* Floating rating badge */}
                <div className="absolute -bottom-3 -left-3 bg-white rounded-2xl shadow-elevated p-3 border border-neutral-100">
                  <div className="flex items-center gap-2">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                    <div>
                      <div className="font-semibold text-neutral-800 text-sm leading-none">
                        {clinic.trust.rating} Rating
                      </div>
                      <div className="text-2xs text-neutral-500 mt-0.5">
                        {clinic.trust.reviewCount} Google Reviews
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -z-10 -top-8 -right-8 w-48 h-48 rounded-full border border-teal-600/20" />
            <div className="absolute -z-10 -bottom-12 -left-12 w-64 h-64 rounded-full border border-teal-600/10" />
          </div>
        </div>

        {/* Bottom notice */}
        <div className="mt-16 pt-8 border-t border-teal-800/50">
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-teal-300/60">
            <span>✓ Medical dermatology</span>
            <span>✓ Advanced laser treatments</span>
            <span>✓ Aesthetic procedures</span>
            <span>✓ Personalised treatment plans</span>
          </div>
        </div>
      </div>
    </section>
  )
}
