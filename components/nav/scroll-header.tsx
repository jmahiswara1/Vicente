'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

type Props = {
  children: React.ReactNode
  className?: string
}

export function ScrollHeader({ children, className }: Props) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-40 transition-all duration-300',
        scrolled
          ? 'bg-bg/90 border-border border-b backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
        className,
      )}
    >
      {children}
    </header>
  )
}
