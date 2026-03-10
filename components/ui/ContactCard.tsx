// components/ui/ContactCard.tsx
import type { LucideIcon } from 'lucide-react'
import { ExternalLink } from 'lucide-react'

interface ContactCardProps {
  icon: LucideIcon
  title: string
  content: string
  href?: string
  linkLabel?: string
  external?: boolean
}

export default function ContactCard({
  icon: Icon,
  title,
  content,
  href,
  linkLabel,
  external = false,
}: ContactCardProps) {
  return (
    <div className="card-clinical p-5">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-teal-600" />
        </div>
        <div className="min-w-0">
          <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-1">
            {title}
          </div>
          <div className="text-sm text-neutral-700 whitespace-pre-line leading-relaxed">
            {content}
          </div>
          {href && linkLabel && (
            <a
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1.5 text-teal-700 text-sm font-medium mt-2 hover:text-teal-800 transition-colors"
            >
              {linkLabel}
              {external && <ExternalLink className="w-3 h-3" />}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
