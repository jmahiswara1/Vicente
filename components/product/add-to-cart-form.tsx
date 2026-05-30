'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { useCart } from '@/lib/store/cart'
import type { Product } from '@/types'
import type { Locale } from '@/lib/i18n/config'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

type Props = {
  product: Product
  locale: Locale
}

export function AddToCartForm({ product, locale }: Props) {
  const t = useTranslations('product')
  const router = useRouter()
  const add = useCart((s) => s.add)
  const [size, setSize] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [added, setAdded] = useState(false)

  function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!size) {
      setError(t('selectSize'))
      return
    }
    setError(null)
    add({
      slug: product.slug,
      size,
      qty: 1,
      snapshot: {
        name: product.name,
        price: product.price,
        image: product.images[0] ?? '',
      },
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  function viewCart() {
    router.push(ROUTES.cart)
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <fieldset>
        <legend className="label text-fg-strong">{t('size')}</legend>
        <div className="mt-4 flex flex-wrap gap-3">
          {product.sizes.map((s) => (
            <label
              key={s}
              className={cn(
                'label border-border hover:border-fg-strong cursor-pointer border px-5 py-3 transition-colors',
                size === s ? 'border-fg-strong bg-fg-strong text-bg' : 'text-fg-strong',
              )}
            >
              <input
                type="radio"
                name="size"
                value={s}
                checked={size === s}
                onChange={() => setSize(s)}
                className="sr-only"
                aria-label={s}
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      {error ? <p className="text-accent text-body-sm">{error}</p> : null}
      {locale ? null : null}

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" variant="primary" size="lg" disabled={added}>
          {added ? t('addedToCart') : t('addToCart')}
        </Button>
        {added ? (
          <button
            type="button"
            onClick={viewCart}
            className="label text-fg-strong border-fg-strong border-b pb-1 transition-opacity hover:opacity-70"
          >
            {t('back')}
          </button>
        ) : null}
      </div>
    </form>
  )
}
