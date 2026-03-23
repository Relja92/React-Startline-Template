import { type ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface AspectRatioProps {
  ratio?: '16/9' | '4/3' | '1/1' | '21/9'
  children: ReactNode
  className?: string
}

const ratioMap = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '21/9': 'aspect-[21/9]',
} as const

/**
 * Container that maintains aspect ratio for images and video embeds.
 *
 * @example
 * <AspectRatio ratio="16/9">
 *   <img src="cover.jpg" className="object-cover w-full h-full" />
 * </AspectRatio>
 */
export function AspectRatio({ ratio = '16/9', children, className }: AspectRatioProps) {
  return (
    <div className={cn('relative overflow-hidden rounded-(--radius-inner)', ratioMap[ratio], className)}>
      {children}
    </div>
  )
}
