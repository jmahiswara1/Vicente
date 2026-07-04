'use client'

import Image from 'next/image'
import { useTranslations, useLocale } from 'next-intl'
import { useCart, selectSubtotal } from '@/lib/store/cart'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/container'
import { useHydrated } from '@/lib/hooks/use-hydrated'
import type { Locale } from '@/lib/i18n/config'

export function CartView() {
  const t = useTranslations('cart')
  const locale = useLocale() as Locale
  const items = useCart((s) => s.items)
  const setQty = useCart((s) => s.setQty)
  const remove = useCart((s) => s.remove)
  const hydrated = useHydrated()

  if (!hydrated) {
    return (
      <Container className="py-section-md">
        <p className="text-muted">…</p>
      </Container>
    )
  }

  if (items.length === 0) {
    return (
      <Container className="py-section-lg">
        <div className="mx-auto max-w-md text-center">
          <h1 className="font-display text-fg-strong text-display-lg">{t('title')}</h1>
          <p className="text-muted text-body-lg mt-6">{t('empty')}</p>
          <Link
            href={ROUTES.collection}
            className="label text-fg-strong border-fg-strong mt-10 inline-block border-b pb-1 transition-opacity hover:opacity-70"
          >
            {t('emptyCta')}
          </Link>
        </div>
      </Container>
    )
  }

  const subtotal = selectSubtotal(items)

  return (
    <Container className="py-section-md">
      <header className="mb-12 flex items-end justify-between">
        <h1 className="font-display text-fg-strong text-display-lg">{t('title')}</h1>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <ul className="border-border divide-border space-y-0 divide-y border-y lg:col-span-8">
          {items.map((item) => (
            <li key={`${item.slug}-${item.size}`} className="flex gap-6 py-8">
              <div className="bg-surface relative aspect-[3/4] w-32 flex-shrink-0 sm:w-40">
                {item.snapshot.image ? (
                  <Image
                    src={item.snapshot.image}
                    alt={item.snapshot.name[locale]}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                ) : null}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <Link
                      href={ROUTES.product(item.slug)}
                      className="font-display text-fg-strong text-heading-md transition-opacity hover:opacity-70"
                    >
                      {item.snapshot.name[locale]}
                    </Link>
                    <p className="text-muted caption mt-2 tracking-wider uppercase">
                      {t('itemsCount', { count: 1 })} · {item.size}
                    </p>
                  </div>
                  <p className="text-fg-strong text-body-md tabular-nums">
                    {formatPrice(item.snapshot.price * item.qty, locale)}
                  </p>
                </div>

                <div className="flex items-center justify-between">
                  <div
                    className="border-border flex items-center gap-4 border"
                    role="group"
                    aria-label={t('qty')}
                  >
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.snapshot.name[locale]}`}
                      onClick={() => setQty(item.slug, item.size, item.qty - 1)}
                      className="text-body-md hover:bg-surface px-3 py-2 transition-colors"
                    >
                      −
                    </button>
                    <span
                      className="text-body-sm w-6 text-center tabular-nums"
                      aria-label={`Quantity: ${item.qty}`}
                    >
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.snapshot.name[locale]}`}
                      onClick={() => setQty(item.slug, item.size, item.qty + 1)}
                      className="text-body-md hover:bg-surface px-3 py-2 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(item.slug, item.size)}
                    className="label text-muted hover:text-fg-strong transition-colors"
                    aria-label={`${t('remove')} ${item.snapshot.name[locale]}`}
                  >
                    {t('remove')}
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:col-span-4">
          <div className="bg-surface p-8 lg:sticky lg:top-24">
            <p className="label text-muted">{t('title')}</p>
            <dl className="text-body-md mt-6 space-y-4">
              <div className="flex items-center justify-between">
                <dt>{t('subtotal')}</dt>
                <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt>{t('shipping')}</dt>
                <dd className="text-muted">{t('shippingCalc')}</dd>
              </div>
              <div className="border-border text-heading-sm flex items-center justify-between border-t pt-4">
                <dt className="font-display text-fg-strong">{t('total')}</dt>
                <dd className="font-display text-fg-strong tabular-nums">
                  {formatPrice(subtotal, locale)}
                </dd>
              </div>
            </dl>
            <Link
              href={ROUTES.checkout}
              className="bg-fg-strong text-bg label hover:bg-fg mt-8 block w-full py-4 text-center transition-colors"
            >
              {t('checkout')}
            </Link>
          </div>
        </aside>
      </div>
    </Container>
  )
}
