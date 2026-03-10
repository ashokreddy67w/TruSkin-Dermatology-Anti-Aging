// components/ui/SectionHeader.tsx
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface SectionHeaderProps {
  label?: string
  title: ReactNode
  description?: string
  centered?: boolean
  className?: string
  id?: string
}

export default function SectionHeader({
  label,
  title,
  description,
  centered = false,
  className,
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-14',
        centered && 'text-center mx-auto max-w-2xl',
        className
      )}
    >
      {label && (
        <div
          className={cn(
            'label-tag mb-3',
            centered && 'justify-center'
          )}
        >
          {label}
        </div>
      )}
      <h2
        id={id}
        className="font-display text-4xl md:text-5xl text-neutral-900 mb-4"
      >
        {title}
      </h2>
      {description && (
        <p className="text-neutral-600 text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  )
}
