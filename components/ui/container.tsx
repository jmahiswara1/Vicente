import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  size?: 'wide' | 'narrow'
}

export function Container({ children, className, size = 'wide', ...rest }: Props) {
  return (
    <div
      className={cn(
        'mx-auto px-6 md:px-10',
        size === 'wide' ? 'max-w-[var(--container-content)]' : 'max-w-3xl',
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  )
}
