import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  index?: string
  children: ReactNode
  className?: string
}

export function SectionLabel({ index, children, className }: Props) {
  return (
    <p className={cn('label text-muted flex items-center gap-3', className)}>
      {index ? <span className="text-fg-strong">{index}</span> : null}
      {index ? <span className="bg-border h-px w-8" aria-hidden /> : null}
      <span>{children}</span>
    </p>
  )
}
