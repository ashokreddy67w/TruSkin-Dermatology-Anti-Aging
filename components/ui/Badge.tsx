// components/ui/Badge.tsx
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

type BadgeVariant = 'teal' | 'sage' | 'sand' | 'neutral' | 'amber'

const variantStyles: Record<BadgeVariant, string> = {
  teal:    'bg-teal-50 text-teal-700 border-teal-100',
  sage:    'bg-sage-50 text-sage-700 border-sage-100',
  sand:    'bg-sand-50 text-sand-700 border-sand-200',
  neutral: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  amber:   'bg-amber-50 text-amber-700 border-amber-100',
}

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

export default function Badge({
  children,
  variant = 'teal',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full border',
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  )
}
