// lib/utils.ts

import { type ClassValue, clsx } from 'clsx'

/**
 * Merge class names safely (Tailwind + conditional)
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

/**
 * Format phone number for tel: links
 */
export function formatPhoneForLink(phone: string): string {
  return phone.replace(/\s+/g, '').replace(/-/g, '')
}

/**
 * Format WhatsApp link with optional pre-filled message
 */
export function whatsappLink(phone: string, message?: string): string {
  const cleaned = phone.replace(/\D/g, '')
  const encodedMsg = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${cleaned}${encodedMsg}`
}

/**
 * Truncate text to n words
 */
export function truncateWords(text: string, maxWords: number): string {
  const words = text.split(' ')
  if (words.length <= maxWords) return text
  return words.slice(0, maxWords).join(' ') + '…'
}

/**
 * Generate stars array for ratings
 */
export function generateStars(rating: number, total = 5): ('full' | 'half' | 'empty')[] {
  return Array.from({ length: total }, (_, i) => {
    if (i < Math.floor(rating)) return 'full'
    if (i < rating) return 'half'
    return 'empty'
  })
}

/**
 * Structured data (JSON-LD) for SEO
 */
export function generateLocalBusinessSchema(clinic: {
  name: string
  description: string
  phone: string
  address: {
    line1: string
    city: string
    state: string
    pin: string
  }
  rating: string
  reviewCount: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dermatologist',
    name: clinic.name,
    description: clinic.description,
    telephone: clinic.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.address.line1,
      addressLocality: clinic.address.city,
      addressRegion: clinic.address.state,
      postalCode: clinic.address.pin,
      addressCountry: 'IN',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: clinic.rating,
      reviewCount: clinic.reviewCount.replace('+', ''),
      bestRating: '5',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '15:30',
        closes: '20:30',
      },
    ],
    priceRange: '₹700',
    currenciesAccepted: 'INR',
    paymentAccepted: 'Credit Card, Debit Card, UPI',
  }
}
