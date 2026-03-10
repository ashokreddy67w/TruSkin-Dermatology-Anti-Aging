// components/sections/TrustBar.tsx
import { Star, Award, Clock, Users, ShieldCheck } from 'lucide-react'
import { clinic } from '@/data/clinic'

const trustItems = [
  {
    icon: Star,
    value: `${clinic.trust.rating} ★`,
    label: `${clinic.trust.reviewCount} ${clinic.trust.reviewPlatform} Reviews`,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Clock,
    value: clinic.trust.yearsExperience,
    label: 'Years of Clinical Experience',
    color: 'text-teal-700',
    bg: 'bg-teal-50',
  },
  {
    icon: Award,
    value: 'MBBS, DDVL',
    label: 'Board-Certified Dermatologist',
    color: 'text-sage-700',
    bg: 'bg-sage-50',
  },
  {
    icon: ShieldCheck,
    value: 'Evidence-Based',
    label: 'Medical Dermatology Practice',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
  },
]

export default function TrustBar() {
  return (
    <section
      className="bg-white border-b border-neutral-100 py-8 md:py-10"
      aria-label="Clinic credentials"
    >
      <div className="container-clinic">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {trustItems.map(({ icon: Icon, value, label, color, bg }) => (
            <div
              key={label}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-neutral-50 transition-colors"
            >
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-neutral-800 text-sm leading-tight truncate">
                  {value}
                </div>
                <div className="text-xs text-neutral-500 mt-0.5 leading-tight">{label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
