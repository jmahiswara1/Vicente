import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'ghost' | 'link'
type Size = 'sm' | 'md' | 'lg'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  children: ReactNode
}

const VARIANT: Record<Variant, string> = {
  primary:
    'bg-fg-strong text-bg hover:bg-fg transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  ghost:
    'border-b border-border-strong text-fg-strong hover:border-fg-strong transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
  link: 'text-fg-strong underline underline-offset-4 decoration-1 hover:decoration-2',
}

const SIZE: Record<Size, string> = {
  sm: 'px-4 py-2 text-label',
  md: 'px-6 py-3.5 text-label',
  lg: 'px-8 py-4 text-label',
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  type = 'button',
  ...rest
}: Props) {
  return (
    <button
      type={type}
      className={cn(
        'label inline-flex items-center justify-center',
        VARIANT[variant],
        SIZE[size],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
