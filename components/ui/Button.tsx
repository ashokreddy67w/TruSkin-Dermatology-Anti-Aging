// components/ui/Button.tsx
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size    = 'sm' | 'md' | 'lg'

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-teal-600 hover:bg-teal-700 text-white shadow-sm hover:shadow-teal hover:-translate-y-0.5 focus:ring-teal-500',
  secondary:
    'border border-teal-600 text-teal-700 hover:bg-teal-50 focus:ring-teal-500',
  ghost:
    'text-teal-700 hover:text-teal-800 hover:bg-teal-50 focus:ring-teal-500',
  danger:
    'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500',
}

const sizeStyles: Record<Size, string> = {
  sm: 'text-xs px-4 py-2 gap-1.5',
  md: 'text-sm px-6 py-3 gap-2',
  lg: 'text-base px-8 py-4 gap-2.5',
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  href?: string
  external?: boolean
  fullWidth?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  external = false,
  fullWidth = false,
  className,
  ...props
}: ButtonProps) {
  const base = cn(
    'inline-flex items-center justify-center font-medium rounded-full',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && 'w-full',
    className
  )

  if (href) {
    return (
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={base}
      >
        {children}
      </Link>
    )
  }

  return (
    <button className={base} {...props}>
      {children}
    </button>
  )
}
