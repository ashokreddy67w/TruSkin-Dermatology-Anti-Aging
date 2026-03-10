// data/clinic.ts
// Single source of truth for all clinic content.
// Replace placeholder values with real data when integrating CMS or API.

export const clinic = {
  name: 'TruSkin',
  fullName: 'TruSkin Dermatology Lasers & Anti-Aging Clinic',
  tagline: 'Evidence-Based Dermatology. Personalised Care.',
  description:
    'A doctor-led dermatology and aesthetic skin treatment centre in Hyderabad, combining clinical expertise with advanced technology to deliver safe, effective, and personalised care.',

  contact: {
    phone: '+91-XXXXXXXXXX', // Replace with actual phone
    whatsapp: '+91-XXXXXXXXXX', // Replace with WhatsApp number
    email: 'appointments@truskinclinic.com', // Replace with actual email
    bookingUrl: '#book', // Replace with actual booking link / Calendly
  },

  address: {
    line1: 'Plot No. 1-65/2/A/46',
    line2: 'Cyber Hills, Road No. 9',
    line3: 'Kakatiya Hills, Kavuri Hills',
    city: 'Madhapur, Hyderabad',
    state: 'Telangana',
    pin: '500081',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.2!2d78.389!3d17.447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sTruSkin+Dermatology!5e0!3m2!1sen!2sin!4v1', // Replace with real embed URL
    googleMapsUrl: 'https://maps.google.com/?q=Kavuri+Hills+Madhapur+Hyderabad',
  },

  hours: {
    weekdays: 'Monday – Saturday',
    time: '3:30 PM – 8:30 PM',
    note: 'Sunday: Closed',
  },

  consultationFee: '₹700',

  payments: ['Credit Card', 'Debit Card', 'UPI', 'Paytm', 'Google Pay'],

  trust: {
    rating: '4.8',
    reviewCount: '125+',
    yearsExperience: '17+',
    reviewPlatform: 'Google',
  },

  social: {
    instagram: 'https://instagram.com/truskinclinic', // Replace
    facebook: 'https://facebook.com/truskinclinic', // Replace
    youtube: '', // Add if available
  },
}

export const doctor = {
  name: 'Dr. Harika Ramisetty',
  credentials: 'MBBS, DDVL',
  titles: ['Dermatologist', 'Cosmetologist', 'Aesthetic Dermatologist'],
  experience: '17+ years',
  bio: `Dr. Harika Ramisetty is a board-certified dermatologist with over 17 years of clinical experience in medical and aesthetic dermatology. 
  
  She combines evidence-based medicine with a deeply personalised approach—taking time to understand the root cause of each patient's skin concern before recommending treatment. Her practice philosophy is grounded in clinical outcomes, patient education, and long-term skin health.
  
  Dr. Ramisetty holds an MBBS degree and a Diploma in Dermatology, Venereology & Leprosy (DDVL), with advanced training in laser technology, anti-aging procedures, and aesthetic dermatology.`,

  shortBio:
    'Board-certified dermatologist with 17+ years of experience, specialising in medical and aesthetic dermatology, laser treatments, and anti-aging procedures.',

  // Replace with actual professional photo path
  photo: '/images/dr-harika-ramisetty.jpg',
  photoAlt: 'Dr. Harika Ramisetty – Dermatologist, TruSkin Clinic Hyderabad',

  specialisations: [
    'Medical Dermatology',
    'Laser Treatments',
    'Aesthetic Dermatology',
    'Anti-Aging Procedures',
    'Scar & Pigmentation Treatment',
  ],
}
