// data/services.ts

export type ServiceCategory = {
  id: string
  label: string
  title: string
  description: string
  icon: string
  accent: string
  services: Service[]
}

export type Service = {
  id: string
  name: string
  description: string
  popular?: boolean
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'medical',
    label: 'Medical Dermatology',
    title: 'Medical Dermatology',
    description:
      'Diagnosis and evidence-based treatment of skin conditions, from common concerns to complex chronic diseases.',
    icon: 'stethoscope',
    accent: 'teal',
    services: [
      {
        id: 'acne',
        name: 'Acne & Pimple Treatment',
        description:
          'Comprehensive care for acne of all grades — from hormonal breakouts to cystic acne — with personalised treatment protocols.',
        popular: true,
      },
      {
        id: 'pigmentation',
        name: 'Pigmentation Treatment',
        description:
          'Targeted treatment for melasma, post-inflammatory hyperpigmentation, dark spots, and uneven skin tone.',
        popular: true,
      },
      {
        id: 'eczema',
        name: 'Eczema Treatment',
        description:
          'Management of atopic dermatitis and contact eczema with prescription-grade topicals and lifestyle guidance.',
      },
      {
        id: 'psoriasis',
        name: 'Psoriasis Treatment',
        description:
          'Chronic psoriasis managed with updated clinical protocols to reduce flares and improve quality of life.',
      },
      {
        id: 'skin-infections',
        name: 'Skin Infections',
        description:
          'Accurate diagnosis and treatment of fungal, bacterial, and viral skin infections.',
      },
      {
        id: 'wart-removal',
        name: 'Wart Removal',
        description:
          'Safe removal of common warts, plantar warts, and molluscum using established dermatological techniques.',
      },
      {
        id: 'skin-cancer-screening',
        name: 'Skin Cancer Screening',
        description:
          'Clinical dermoscopic examination to detect early signs of skin malignancy and pre-cancerous lesions.',
      },
    ],
  },
  {
    id: 'aesthetic',
    label: 'Aesthetic Dermatology',
    title: 'Aesthetic Dermatology',
    description:
      'Doctor-administered aesthetic treatments focused on natural results, skin quality, and evidence-based rejuvenation.',
    icon: 'sparkles',
    accent: 'sage',
    services: [
      {
        id: 'anti-aging',
        name: 'Anti-Aging Treatments',
        description:
          'Comprehensive anti-aging plans addressing fine lines, volume loss, texture, and skin laxity.',
        popular: true,
      },
      {
        id: 'dermal-fillers',
        name: 'Dermal Fillers',
        description:
          'Hyaluronic acid-based fillers administered by Dr. Ramisetty for natural volumisation and facial contouring.',
      },
      {
        id: 'skin-rejuvenation',
        name: 'Skin Rejuvenation',
        description:
          'Multi-modal rejuvenation including chemical peels, mesotherapy, and skin-boosting treatments.',
        popular: true,
      },
      {
        id: 'aesthetic-consultation',
        name: 'Aesthetic Consultation',
        description:
          'A thorough, no-pressure consultation to assess your skin and map out a personalised aesthetic plan.',
      },
    ],
  },
  {
    id: 'laser',
    label: 'Laser & Advanced',
    title: 'Laser & Advanced Treatments',
    description:
      'State-of-the-art laser technology for hair removal, skin resurfacing, scar reduction, and age-spot correction.',
    icon: 'zap',
    accent: 'sand',
    services: [
      {
        id: 'laser-hair-removal',
        name: 'Laser Hair Removal (Face)',
        description:
          'Permanent hair reduction using medical-grade laser systems calibrated for Indian skin tones.',
        popular: true,
      },
      {
        id: 'laser-resurfacing',
        name: 'Laser Skin Resurfacing',
        description:
          'Fractional laser resurfacing for improved skin texture, tone, and overall complexion quality.',
      },
      {
        id: 'scar-treatment',
        name: 'Scar Treatment',
        description:
          'Laser and dermatological management of acne scars, surgical scars, and traumatic scars.',
        popular: true,
      },
      {
        id: 'sunspots',
        name: 'Sunspot Treatment',
        description:
          'Targeted treatment of solar lentigines and age spots using precise laser and light-based technologies.',
      },
      {
        id: 'wrinkle-reduction',
        name: 'Wrinkle Reduction',
        description:
          'Non-surgical reduction of fine lines and dynamic wrinkles using laser, botulinum toxin, and radiofrequency.',
      },
    ],
  },
]

// Flat list of all services (useful for search / sitemap)
export const allServices = serviceCategories.flatMap((cat) =>
  cat.services.map((s) => ({ ...s, category: cat.id, categoryLabel: cat.label }))
)

// Popular services
export const popularServices = allServices.filter((s) => s.popular)
