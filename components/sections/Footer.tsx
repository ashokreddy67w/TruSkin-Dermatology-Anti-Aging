// components/sections/Footer.tsx
import Link from 'next/link'
import { clinic, doctor } from '@/data/clinic'
import { MapPin, Clock, Phone, MessageCircle, Mail, Instagram, Facebook } from 'lucide-react'

const footerNav = [
  {
    title: 'Clinic',
    links: [
      { href: '/', label: 'Home' },
      { href: '/about', label: 'About Dr. Ramisetty' },
      { href: '/services', label: 'Services' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Services',
    links: [
      { href: '/services#medical', label: 'Medical Dermatology' },
      { href: '/services#aesthetic', label: 'Aesthetic Dermatology' },
      { href: '/services#laser', label: 'Laser Treatments' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-neutral-950 text-neutral-400" role="contentinfo">
      {/* Main footer */}
      <div className="container-clinic py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
                <span className="font-display font-semibold text-white text-sm leading-none">TS</span>
              </div>
              <div>
                <div className="font-display font-semibold text-white text-base leading-tight">
                  TruSkin
                </div>
                <div className="text-2xs text-neutral-500 font-medium leading-none">
                  Dermatology & Anti-Aging
                </div>
              </div>
            </Link>

            <p className="text-sm leading-relaxed mb-5 text-neutral-500">
              Doctor-led dermatology and aesthetic clinic in Madhapur, Hyderabad.
              Evidence-based. Personalised. Trusted by patients since {new Date().getFullYear() - 17}.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              {clinic.social.instagram && (
                <a
                  href={clinic.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-teal-700 flex items-center justify-center transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {clinic.social.facebook && (
                <a
                  href={clinic.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-neutral-800 hover:bg-teal-700 flex items-center justify-center transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.title}>
              <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm hover:text-teal-400 transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact column */}
          <div>
            <h3 className="text-white text-sm font-semibold mb-4 tracking-wide">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${clinic.contact.phone}`}
                  className="flex items-start gap-2.5 text-sm hover:text-teal-400 transition-colors"
                >
                  <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {clinic.contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${clinic.contact.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 text-sm hover:text-teal-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${clinic.contact.email}`}
                  className="flex items-start gap-2.5 text-sm hover:text-teal-400 transition-colors"
                >
                  <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  {clinic.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <address className="not-italic leading-relaxed">
                  Kavuri Hills, Madhapur<br />
                  Hyderabad, Telangana 500081
                </address>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div>{clinic.hours.weekdays}</div>
                  <div className="text-teal-500 font-medium">{clinic.hours.time}</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-neutral-800">
        <div className="container-clinic py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-600">
          <p>
            © {new Date().getFullYear()} {clinic.fullName}. All rights reserved.
          </p>
          <p>
            Website designed for medical practice use.
          </p>
        </div>
      </div>
    </footer>
  )
}
