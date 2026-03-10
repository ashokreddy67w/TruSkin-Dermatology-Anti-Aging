// components/ui/StarRating.tsx
import { Star } from 'lucide-react'
import { generateStars } from '@/lib/utils'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  className?: string
}

const sizeMap = {
  sm: 'w-3 h-3',
  md: 'w-4 h-4',
  lg: 'w-5 h-5',
}

export default function StarRating({
  rating,
  size = 'md',
  showValue = false,
  className,
}: StarRatingProps) {
  const stars = generateStars(rating)

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <div className="flex gap-0.5">
        {stars.map((type, i) => (
          <Star
            key={i}
            className={cn(
              sizeMap[size],
              type === 'full'  ? 'fill-amber-400 text-amber-400' :
              type === 'half'  ? 'fill-amber-200 text-amber-400' :
                                 'fill-neutral-200 text-neutral-200'
            )}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-sm font-semibold text-neutral-700 ml-1">{rating}</span>
      )}
    </div>
  )
}
