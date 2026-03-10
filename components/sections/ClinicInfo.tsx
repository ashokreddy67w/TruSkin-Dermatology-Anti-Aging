// components/sections/ClinicInfo.tsx
import { clinic } from '@/data/clinic'
import {
  MapPin, Clock, CreditCard, Phone, MessageCircle,
  Building2, Navigation
} from 'lucide-react'

export default function ClinicInfo() {
  return (
    <section
      className="section-pad bg-white"
      aria-labelledby="clinic-info-heading"
    >
      <div className="container-clinic">
        {/* Header */}
        <div className="section-title-block mb-12">
          <span className="label-tag mb-3 block">Clinic Information</span>
          <h2 id="clinic-info-heading" className="font-display text-neutral-900">
            Visit TruSkin Clinic
          </h2>
          <p>
            Located in the heart of Kavuri Hills, Madhapur — easily accessible
            from HITEC City and surrounding areas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {/* Address */}
          <div className="card-clinical p-6 lg:col-span-1">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 mb-3">Address</h3>
                <address className="not-italic text-neutral-600 text-sm leading-relaxed">
                  {clinic.address.line1}<br />
                  {clinic.address.line2}<br />
                  {clinic.address.line3}<br />
                  {clinic.address.city}<br />
                  {clinic.address.state} {clinic.address.pin}
                </address>
                <a
                  href={clinic.address.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-teal-700 text-sm font-medium mt-4 hover:text-teal-800"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            </div>
          </div>

          {/* Hours + Fee */}
          <div className="card-clinical p-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <h3 className="font-semibold text-neutral-800 mb-2">Clinic Hours</h3>
                <div className="text-sm text-neutral-600 space-y-1">
                  <div className="flex justify-between gap-6">
                    <span>{clinic.hours.weekdays}</span>
                    <span className="font-medium text-neutral-800">{clinic.hours.time}</span>
                  </div>
                  <div className="text-neutral-400">{clinic.hours.note}</div>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-5">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <CreditCard className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-neutral-800 mb-1">Consultation Fee</h3>
                  <div className="font-display text-3xl text-teal-700">{clinic.consultationFee}</div>
                  <div className="text-xs text-neutral-400 mt-1">per consultation</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact + Payments */}
          <div className="card-clinical p-6 space-y-6">
            <div>
              <h3 className="font-semibold text-neutral-800 mb-4">Contact</h3>
              <div className="space-y-3">
                <a
                  href={`tel:${clinic.contact.phone}`}
                  className="flex items-center gap-3 text-sm text-neutral-700 hover:text-teal-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  {clinic.contact.phone}
                </a>
                <a
                  href={`https://wa.me/${clinic.contact.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-neutral-700 hover:text-teal-700 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-neutral-100 flex items-center justify-center">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="border-t border-neutral-100 pt-5">
              <h3 className="font-semibold text-neutral-800 mb-3">Payments Accepted</h3>
              <div className="flex flex-wrap gap-2">
                {clinic.payments.map((p) => (
                  <span
                    key={p}
                    className="text-xs bg-neutral-100 text-neutral-600 px-2.5 py-1 rounded-lg"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Clinic infrastructure note */}
        <div className="bg-teal-50 border border-teal-100 rounded-2xl p-6">
          <div className="flex items-start gap-3">
            <Building2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-teal-800 mb-1">Clinic Setup</h3>
              <p className="text-teal-700/80 text-sm leading-relaxed">
                TruSkin is a consultation-focused dermatology clinic with a comfortable waiting area
                (capacity 10–15 patients). All treatments are performed in-clinic by Dr. Ramisetty.
                Prescription medicines can be collected from a pharmacy nearby. Diagnostic tests, if
                required, can be done at labs in the vicinity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
