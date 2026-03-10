'use client'
// components/sections/Navbar.tsx
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Phone, Menu, X, ChevronDown } from 'lucide-react'
import { clinic } from '@/data/clinic'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About Dr. Ramisetty' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      {/* Top utility bar */}
      <div className="hidden md:block bg-teal-950 text-teal-200 text-xs py-2">
        <div className="container-clinic flex items-center justify-between">
          <p>
            Mon – Sat &nbsp;·&nbsp; 3:30 PM – 8:30 PM &nbsp;·&nbsp; Kavuri Hills, Madhapur
          </p>
          <a
            href={`tel:${clinic.contact.phone}`}
            className="flex items-center gap-1.5 text-teal-300 hover:text-white transition-colors font-medium"
          >
            <Phone className="w-3 h-3" />
            {clinic.contact.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <header
        className={cn(
          'fixed top-0 md:top-8 left-0 right-0 z-50 transition-all duration-300',
          scrolled || mobileOpen
            ? 'bg-white/95 backdrop-blur-md shadow-clinical border-b border-neutral-100'
            : 'bg-transparent',
          // On mobile, always show solid nav since hero is behind it
          'max-md:bg-white/95 max-md:backdrop-blur-md max-md:shadow-clinical max-md:border-b max-md:border-neutral-100'
        )}
        role="banner"
      >
        <div className="container-clinic">
          <div className="flex items-center justify-between h-16 md:h-18">
            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 group"
              aria-label="TruSkin Dermatology – Home"
            >
              <div className="flex items-center gap-2.5">
                {/* Wordmark logo — replace with actual SVG logo */}
                <div className="w-8 h-8 rounded-lg bg-teal-600 flex items-center justify-center">
                  <span className="font-display font-semibold text-white text-sm leading-none">
                    TS
                  </span>
                </div>
                <div>
                  <div className="font-display font-semibold text-teal-900 text-lg leading-tight tracking-tight">
                    TruSkin
                  </div>
                  <div className="text-2xs text-neutral-500 font-medium tracking-wide leading-none hidden sm:block">
                    Dermatology & Anti-Aging
                  </div>
                </div>
              </div>
            </Link>

            {/* Desktop nav links */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150',
                    pathname === href
                      ? 'text-teal-700 bg-teal-50'
                      : 'text-neutral-600 hover:text-teal-700 hover:bg-neutral-50'
                  )}
                  aria-current={pathname === href ? 'page' : undefined}
                >
                  {label}
                  {pathname === href && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-teal-500 rounded-full" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a
                href={`tel:${clinic.contact.phone}`}
                className="flex items-center gap-1.5 text-sm text-neutral-600 hover:text-teal-700 transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="font-medium">{clinic.contact.phone}</span>
              </a>
              <a
                href={clinic.contact.bookingUrl}
                className="btn-primary text-sm px-5 py-2.5"
              >
                Book Consultation
              </a>
            </div>

            {/* Mobile actions */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href={`tel:${clinic.contact.phone}`}
                className="flex items-center justify-center w-9 h-9 rounded-full bg-teal-50 text-teal-700"
                aria-label="Call clinic"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex items-center justify-center w-9 h-9 rounded-full border border-neutral-200 text-neutral-700"
                aria-expanded={mobileOpen}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              >
                {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-neutral-100 bg-white">
            <nav className="container-clinic py-4 space-y-1" aria-label="Mobile navigation">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'flex items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors',
                    pathname === href
                      ? 'bg-teal-50 text-teal-700'
                      : 'text-neutral-700 hover:bg-neutral-50'
                  )}
                >
                  {label}
                </Link>
              ))}
              <div className="pt-4 pb-2 border-t border-neutral-100 mt-4">
                <a
                  href={clinic.contact.bookingUrl}
                  className="btn-primary w-full justify-center"
                >
                  Book Consultation
                </a>
                <p className="text-center text-xs text-neutral-400 mt-3">
                  Mon – Sat · 3:30 PM – 8:30 PM
                </p>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  )
}
