'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter, usePathname } from '@/lib/i18n/navigation'
import { useSearchParams } from 'next/navigation'
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/constants'
import { cn } from '@/lib/utils'

const PARAM = 'category'

export function CategoryFilter() {
  const t = useTranslations('collection')
  const router = useRouter()
  const pathname = usePathname()
  const params = useSearchParams()
  const [pending, setPending] = useState(false)

  const active = (params.get(PARAM) as ProductCategory | null) ?? null

  function setCategory(next: ProductCategory | null) {
    setPending(true)
    const newParams = new URLSearchParams(params.toString())
    if (next) newParams.set(PARAM, next)
    else newParams.delete(PARAM)
    const qs = newParams.toString()
    router.replace(`${pathname}${qs ? `?${qs}` : ''}`, { scroll: false })
    setPending(false)
  }

  return (
    <ul className="label flex flex-wrap items-center gap-x-8 gap-y-2">
      <li>
        <button
          type="button"
          onClick={() => setCategory(null)}
          disabled={pending}
          className={cn(
            'transition-opacity hover:opacity-70',
            active === null ? 'text-fg-strong underline underline-offset-4' : 'text-muted',
          )}
        >
          {t('filterAll')}
        </button>
      </li>
      {PRODUCT_CATEGORIES.map((cat) => (
        <li key={cat}>
          <button
            type="button"
            onClick={() => setCategory(cat)}
            disabled={pending}
            className={cn(
              'transition-opacity hover:opacity-70',
              active === cat ? 'text-fg-strong underline underline-offset-4' : 'text-muted',
            )}
          >
            {cat}
          </button>
        </li>
      ))}
    </ul>
  )
}
