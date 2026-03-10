// app/contact/page.tsx
import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/metadata'
import { clinic } from '@/data/clinic'
import ContactCard from '@/components/ui/ContactCard'
import {
  MapPin, Phone, Mail, Clock, CreditCard,
  MessageCircle, Navigation
} from 'lucide-react'

export const metadata: Metadata = pageMetadata({
  title: 'Contact & Appointments',
  description:
    'Book a dermatology consultation at TruSkin Clinic, Madhapur Hyderabad. Consultation fee ₹700. Mon–Sat 3:30 PM–8:30 PM. Call or WhatsApp to book.',
  alternates: { canonical: '/contact' },
})

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-teal-950 text-white pt-36 pb-20">
        <div className="container-clinic">
          <span className="label-tag text-teal-300 mb-4 block">Get in Touch</span>
          <h1 className="font-display text-4xl md:text-5xl text-white mb-4">
            Book a Consultation
          </h1>
          <p className="text-teal-100/80 text-lg max-w-xl">
            Consultation fee: <strong className="text-white">{clinic.consultationFee}</strong>.
            Available Monday through Saturday, 3:30 PM – 8:30 PM.
          </p>
        </div>
      </section>

      <section className="section-pad bg-sand-50">
        <div className="container-clinic">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left – contact info */}
            <div className="lg:col-span-1 space-y-5">
              <ContactCard
                icon={Phone}
                title="Phone"
                content={clinic.contact.phone}
                href={`tel:${clinic.contact.phone}`}
                linkLabel="Call now"
              />
              <ContactCard
                icon={MessageCircle}
                title="WhatsApp"
                content="Message us for appointment availability"
                href={`https://wa.me/${clinic.contact.whatsapp.replace(/\D/g, '')}?text=Hi%2C%20I%20would%20like%20to%20book%20a%20consultation%20at%20TruSkin%20Dermatology.`}
                linkLabel="Open WhatsApp"
                external
              />
              <ContactCard
                icon={Mail}
                title="Email"
                content={clinic.contact.email}
                href={`mailto:${clinic.contact.email}`}
                linkLabel="Send email"
              />
              <ContactCard
                icon={Clock}
                title="Clinic Hours"
                content={`${clinic.hours.weekdays}\n${clinic.hours.time}\n${clinic.hours.note}`}
              />
              <ContactCard
                icon={CreditCard}
                title="Payment Methods"
                content={clinic.payments.join(' · ')}
              />
            </div>

            {/* Right – address + map */}
            <div className="lg:col-span-2 space-y-6">
              {/* Address */}
              <div className="card-clinical p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-neutral-800 mb-2">Clinic Address</h3>
                    <address className="not-italic text-neutral-600 leading-relaxed text-sm">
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
                      className="inline-flex items-center gap-2 text-teal-700 text-sm font-medium mt-3 hover:text-teal-800 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Get directions
                    </a>
                  </div>
                </div>
              </div>

              {/* Map embed */}
              <div className="card-clinical overflow-hidden aspect-[4/3]">
                <iframe
                  src={clinic.address.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="TruSkin Dermatology Clinic location map"
                  className="w-full h-full"
                />
              </div>

              {/* Landmark note */}
              <p className="text-sm text-neutral-500 flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-neutral-400" />
                Located in Kavuri Hills, Madhapur — close to Cyber Hills and accessible from
                HITEC City. Street parking is available nearby.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
