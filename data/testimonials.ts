// data/testimonials.ts
// Replace with real testimonials from Google Reviews or patient consent forms.

export type Testimonial = {
  id: string
  name: string
  initial: string
  concern: string
  rating: number
  text: string
  date: string
  verified: boolean
  source: 'google' | 'direct'
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Priya S.',
    initial: 'P',
    concern: 'Acne Treatment',
    rating: 5,
    text: 'Dr. Harika is exceptionally thorough. She explained exactly why I was breaking out rather than just prescribing a generic cream. After three months on her personalised protocol, my skin is the clearest it has been in years. Highly recommend.',
    date: 'March 2024',
    verified: true,
    source: 'google',
  },
  {
    id: 't2',
    name: 'Rahul M.',
    initial: 'R',
    concern: 'Laser Hair Removal',
    rating: 5,
    text: 'Very professional setup and the doctor made the whole process comfortable. She calibrated the laser settings specifically for my skin type. Results have been consistently good across all sessions.',
    date: 'February 2024',
    verified: true,
    source: 'google',
  },
  {
    id: 't3',
    name: 'Ananya K.',
    initial: 'A',
    concern: 'Pigmentation',
    rating: 5,
    text: 'I had tried several clinics for my melasma without success. Dr. Ramisetty identified the hormonal component I had been missing and adjusted the treatment accordingly. Noticeable improvement within 6 weeks.',
    date: 'January 2024',
    verified: true,
    source: 'google',
  },
  {
    id: 't4',
    name: 'Sanjay V.',
    initial: 'S',
    concern: 'Scar Treatment',
    rating: 5,
    text: 'Consulted for old acne scars. Dr. Harika was honest about what was achievable and what was not — I appreciated that transparency. The laser treatment has made a significant difference over four sessions.',
    date: 'December 2023',
    verified: true,
    source: 'google',
  },
  {
    id: 't5',
    name: 'Meghna R.',
    initial: 'M',
    concern: 'Eczema',
    rating: 5,
    text: 'Finally found a dermatologist who takes chronic eczema seriously. She went through my history, identified my triggers, and gave me a management plan that actually works. The clinic has a calm, unhurried atmosphere.',
    date: 'November 2023',
    verified: true,
    source: 'google',
  },
  {
    id: 't6',
    name: 'Deepa L.',
    initial: 'D',
    concern: 'Anti-Aging',
    rating: 5,
    text: 'Had an aesthetic consultation with Dr. Ramisetty. She was refreshingly honest — advised me against certain procedures and recommended a simpler, more targeted approach. The results look natural, not overdone.',
    date: 'October 2023',
    verified: true,
    source: 'google',
  },
]

export const highlightedThemes = [
  {
    icon: 'search',
    label: 'Root cause diagnosis',
    description: 'Patients appreciate that Dr. Ramisetty explains the underlying cause, not just the symptom.',
  },
  {
    icon: 'clipboard',
    label: 'Personalised plans',
    description: 'Treatment plans tailored to skin type, lifestyle, and individual health history.',
  },
  {
    icon: 'message-circle',
    label: 'Clear communication',
    description: 'Consultations are unhurried, honest, and patient-centric.',
  },
  {
    icon: 'trending-up',
    label: 'Visible results',
    description: 'Consistent feedback on measurable improvement and long-term outcomes.',
  },
]
