// components/sections/AppointmentCTA.tsx
import { clinic } from '@/data/clinic'
import { Phone, MessageCircle, Calendar, ArrowRight } from 'lucide-react'

interface AppointmentCTAProps {
  variant?: 'default' | 'compact'
}

export default function AppointmentCTA({ variant = 'default' }: AppointmentCTAProps) {
  if (variant === 'compact') {
    return (
      <div className="bg-teal-700 rounded-2xl p-6 text-white">
        <h3 className="font-display text-2xl mb-2">Book a Consultation</h3>
        <p className="text-teal-200 text-sm mb-4">
          {clinic.consultationFee} · Mon–Sat, 3:30–8:30 PM
        </p>
        <div className="flex flex-wrap gap-2">
          <a href={clinic.contact.bookingUrl} className="btn-primary bg-white text-teal-800 hover:bg-teal-50 text-sm px-4 py-2.5">
            Book Now
          </a>
          <a href={`tel:${clinic.contact.phone}`} className="btn-secondary border-teal-500/50 text-teal-200 hover:bg-teal-600/50 text-sm px-4 py-2.5">
            Call
          </a>
        </div>
      </div>
    )
  }

  return (
    <section
      className="section-pad bg-teal-950 relative overflow-hidden"
      aria-labelledby="cta-heading"
    >
      {/* Decorative bg */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-teal-800/30 blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-teal-700/20 blur-2xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="container-clinic relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <span className="label-tag text-teal-300 justify-center mb-4 block">
            Book an Appointment
          </span>
          <h2
            id="cta-heading"
            className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6"
          >
            Ready to Take Care of{' '}
            <em className="not-italic text-teal-300">Your Skin?</em>
          </h2>
          <p className="text-teal-100/75 text-lg mb-10 max-w-xl mx-auto">
            Consult with Dr. Harika Ramisetty for an evidence-based assessment
            of your skin and a personalised treatment plan.
          </p>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href={clinic.contact.bookingUrl}
              className="inline-flex items-center gap-2.5 bg-white text-teal-800 hover:bg-teal-50 text-sm font-semibold px-8 py-4 rounded-full transition-all duration-200 hover:-translate-y-0.5 shadow-lg w-full sm:w-auto justify-center"
            >
              <Calendar className="w-4 h-4" />
              Book Consultation · {clinic.consultationFee}
            </a>
            <a
              href={`https://wa.me/${clinic.contact.whatsapp.replace(/\D/g, '')}?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation%20at%20TruSkin%20Dermatology.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-teal-500/50 text-teal-200 hover:bg-teal-800/50 hover:border-teal-400 text-sm font-medium px-8 py-4 rounded-full transition-all duration-200 w-full sm:w-auto justify-center"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
            <a
              href={`tel:${clinic.contact.phone}`}
              className="inline-flex items-center gap-2.5 text-teal-300/80 hover:text-teal-200 text-sm font-medium py-4 transition-colors w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4" />
              {clinic.contact.phone}
            </a>
          </div>

          {/* Hours reminder */}
          <div className="inline-flex items-center gap-2 bg-teal-800/40 border border-teal-700/40 rounded-full px-5 py-2.5 text-sm text-teal-200/80">
            <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse-soft" />
            {clinic.hours.weekdays} &nbsp;·&nbsp; {clinic.hours.time}
          </div>
        </div>
      </div>
    </section>
  )
}
