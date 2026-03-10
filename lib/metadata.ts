// lib/metadata.ts
import type { Metadata } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://truskinclinic.com'

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'TruSkin Dermatology Lasers & Anti-Aging Clinic | Madhapur, Hyderabad',
    template: '%s | TruSkin Dermatology Hyderabad',
  },
  description:
    'Doctor-led dermatology clinic in Madhapur, Hyderabad. Expert skin care by Dr. Harika Ramisetty (MBBS, DDVL) — acne, pigmentation, laser treatments, anti-aging, and more. 4.8★ Google rated. Book consultation at ₹700.',
  keywords: [
    'dermatologist Hyderabad',
    'skin clinic Madhapur',
    'acne treatment Hyderabad',
    'laser hair removal Hyderabad',
    'pigmentation treatment',
    'anti aging skin clinic',
    'aesthetic dermatology Hyderabad',
    'Dr Harika Ramisetty',
    'TruSkin Dermatology',
    'skin doctor Kavuri Hills',
    'eczema psoriasis treatment',
    'scar treatment laser Hyderabad',
  ],
  authors: [{ name: 'TruSkin Dermatology Lasers & Anti-Aging Clinic' }],
  creator: 'TruSkin Dermatology',
  publisher: 'TruSkin Dermatology',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'TruSkin Dermatology',
    title: 'TruSkin Dermatology Lasers & Anti-Aging Clinic | Hyderabad',
    description:
      'Expert dermatology care in Madhapur, Hyderabad. Dr. Harika Ramisetty — 17+ years experience, 4.8★ rated. Medical & aesthetic dermatology, laser treatments.',
    images: [
      {
        url: '/og-image.jpg', // Replace with actual OG image
        width: 1200,
        height: 630,
        alt: 'TruSkin Dermatology Clinic Hyderabad',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TruSkin Dermatology | Madhapur, Hyderabad',
    description:
      'Doctor-led skin clinic. Acne, laser treatments, anti-aging & more. 4.8★ on Google. Book at ₹700.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: BASE_URL,
  },
  verification: {
    google: 'YOUR_GOOGLE_SITE_VERIFICATION', // Replace
  },
}

export function pageMetadata(overrides: Partial<Metadata>): Metadata {
  return {
    ...defaultMetadata,
    ...overrides,
  }
}
