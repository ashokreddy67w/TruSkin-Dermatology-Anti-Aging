// components/sections/WhyChooseUs.tsx
import { Search, FileText, MessageCircle, TrendingUp, Microscope, Heart } from 'lucide-react'

const differentiators = [
  {
    icon: Search,
    title: 'Root-Cause Diagnosis',
    description:
      'Dr. Ramisetty investigates the underlying cause of your skin concern — hormonal, environmental, genetic — before recommending any treatment.',
  },
  {
    icon: FileText,
    title: 'Personalised Treatment Plans',
    description:
      'No cookie-cutter protocols. Every plan is tailored to your skin type, lifestyle, medical history, and aesthetic goals.',
  },
  {
    icon: MessageCircle,
    title: 'Clear, Honest Communication',
    description:
      'You will understand exactly what\'s happening with your skin, what the treatment involves, and what realistic outcomes look like.',
  },
  {
    icon: TrendingUp,
    title: 'Visible, Measurable Results',
    description:
      'Patients consistently report meaningful, visible improvement — backed by before-and-after documentation where appropriate.',
  },
  {
    icon: Microscope,
    title: 'Advanced Laser Technology',
    description:
      'Medical-grade laser systems calibrated for Indian skin tones. Safe, precise, and effective for a range of skin conditions.',
  },
  {
    icon: Heart,
    title: 'Patient-First Approach',
    description:
      'Consultations are never rushed. You are treated as a whole person, not a diagnosis — with genuine care for long-term skin health.',
  },
]

export default function WhyChooseUs() {
  return (
    <section
      className="section-pad bg-teal-950 text-white"
      aria-labelledby="why-heading"
    >
      <div className="container-clinic">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="label-tag text-teal-300 justify-center mb-4 block">
            The TruSkin Difference
          </span>
          <h2
            id="why-heading"
            className="font-display text-4xl md:text-5xl text-white mb-4"
          >
            Why Patients Choose{' '}
            <em className="not-italic text-teal-300">TruSkin</em>
          </h2>
          <p className="text-teal-100/70 text-lg">
            A medical practice built on clinical rigour, transparency, and
            genuinely personalised care.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {differentiators.map(({ icon: Icon, title, description }, i) => (
            <div
              key={title}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-teal-500/30 rounded-2xl p-6 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-teal-700/40 group-hover:bg-teal-600/40 flex items-center justify-center mb-4 transition-colors">
                <Icon className="w-5 h-5 text-teal-300" />
              </div>
              <h3 className="font-sans font-semibold text-white mb-2 text-base">
                {title}
              </h3>
              <p className="text-teal-100/65 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
