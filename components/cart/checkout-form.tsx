'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useRouter } from '@/lib/i18n/navigation'
import { useCart, selectSubtotal } from '@/lib/store/cart'
import { ROUTES } from '@/lib/routes'
import { ORDERS_STORAGE_KEY } from '@/lib/constants'
import { formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/container'
import { Field, TextField } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/config'
import type { Order } from '@/types'

const REQUIRED_FIELDS = ['fullName', 'email', 'phone', 'address', 'city', 'postalCode'] as const
type RequiredField = (typeof REQUIRED_FIELDS)[number]

export function CheckoutForm() {
  const t = useTranslations('checkout')
  const tAuth = useTranslations('auth')
  const locale = useLocale() as Locale
  const router = useRouter()

  const items = useCart((s) => s.items)
  const clear = useCart((s) => s.clear)
  const subtotal = selectSubtotal(items)

  const [errors, setErrors] = useState<Partial<Record<RequiredField, string>>>({})
  const [submitting, setSubmitting] = useState(false)

  function placeOrder(formData: FormData) {
    const next: Partial<Record<RequiredField, string>> = {}
    REQUIRED_FIELDS.forEach((key) => {
      const value = String(formData.get(key) ?? '').trim()
      if (!value) next[key] = tAuth('errorRequired')
    })
    setErrors(next)
    if (Object.keys(next).length > 0) return

    setSubmitting(true)
    const now = new Date()
    const order: Order = {
      id: `VCT-${now.getTime().toString(36).toUpperCase()}`,
      createdAt: now.toISOString(),
      items,
      total: subtotal,
      shipping: {
        fullName: String(formData.get('fullName')),
        email: String(formData.get('email')),
        phone: String(formData.get('phone')),
        address: String(formData.get('address')),
        city: String(formData.get('city')),
        postalCode: String(formData.get('postalCode')),
        notes: String(formData.get('notes') ?? ''),
      },
      status: 'placed',
    }
    persistOrder(order)
    clear()
    router.push(`${ROUTES.checkoutSuccess}?id=${order.id}`)
  }

  if (items.length === 0) {
    return (
      <Container className="py-section-lg">
        <div className="mx-auto max-w-md text-center">
          <h1 className="font-display text-fg-strong text-display-lg">{t('title')}</h1>
          <p className="text-muted text-body-lg mt-6">{t('summary')}</p>
        </div>
      </Container>
    )
  }

  return (
    <Container className="py-section-md">
      <h1 className="font-display text-fg-strong text-display-lg">{t('title')}</h1>

      <form
        action={placeOrder}
        className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        noValidate
      >
        <fieldset className="space-y-8 lg:col-span-7">
          <legend className="label text-muted">{t('shippingDetails')}</legend>

          <Field name="fullName" label={t('fullName')} error={errors.fullName} required />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field name="email" type="email" label={t('email')} error={errors.email} required />
            <Field name="phone" type="tel" label={t('phone')} error={errors.phone} required />
          </div>
          <Field name="address" label={t('address')} error={errors.address} required />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field name="city" label={t('city')} error={errors.city} required />
            <Field name="postalCode" label={t('postalCode')} error={errors.postalCode} required />
          </div>
          <TextField name="notes" label={t('notes')} placeholder={t('notesPlaceholder')} hint="" />
        </fieldset>

        <aside className="lg:col-span-5">
          <div className="bg-surface p-8 lg:sticky lg:top-24">
            <p className="label text-muted">{t('summary')}</p>
            <ul className="border-border divide-border mt-6 divide-y border-y">
              {items.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="flex gap-4 py-4">
                  <div className="bg-surface-2 relative aspect-[3/4] w-16 flex-shrink-0">
                    {item.snapshot.image ? (
                      <Image
                        src={item.snapshot.image}
                        alt={item.snapshot.name[locale]}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4">
                    <div>
                      <p className="text-fg-strong text-body-sm">{item.snapshot.name[locale]}</p>
                      <p className="caption text-muted mt-1">
                        {item.size} · {item.qty}
                      </p>
                    </div>
                    <p className="text-body-sm tabular-nums">
                      {formatPrice(item.snapshot.price * item.qty, locale)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <dl className="text-body-md mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <dt>{t('summary')}</dt>
                <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
              </div>
              <div className="border-border text-heading-sm flex items-center justify-between border-t pt-4">
                <dt className="font-display text-fg-strong">{t('summary')}</dt>
                <dd className="font-display text-fg-strong tabular-nums">
                  {formatPrice(subtotal, locale)}
                </dd>
              </div>
            </dl>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="mt-8 w-full"
              disabled={submitting}
            >
              {t('placeOrder')}
            </Button>
          </div>
        </aside>
      </form>
    </Container>
  )
}

function persistOrder(order: Order): void {
  if (typeof window === 'undefined') return
  const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY)
  const list: Order[] = raw ? (JSON.parse(raw) as Order[]) : []
  list.unshift(order)
  window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(list))
}
