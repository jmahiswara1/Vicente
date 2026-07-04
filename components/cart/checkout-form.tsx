'use client'

import Image from 'next/image'
import { useActionState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useCart, selectSubtotal } from '@/lib/store/cart'
import { createOrderAction, type CheckoutState } from '@/lib/actions/orders'
import { formatPrice } from '@/lib/format'
import { Container } from '@/components/ui/container'
import { Field, TextField } from '@/components/ui/field'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/config'
import type { User } from '@/types'

type Props = {
  user?: User
}

const INITIAL: CheckoutState = {}

export function CheckoutForm({ user }: Props) {
  const t = useTranslations('checkout')
  const locale = useLocale() as Locale

  const items = useCart((s) => s.items)
  const subtotal = selectSubtotal(items)
  const [state, action, pending] = useActionState(createOrderAction, INITIAL)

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
        action={action}
        className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        noValidate
      >
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="items" value={JSON.stringify(items)} />

        <fieldset className="space-y-8 lg:col-span-7">
          <legend className="label text-muted">{t('shippingDetails')}</legend>

          <Field name="fullName" label={t('fullName')} defaultValue={user?.name} required />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field
              name="email"
              type="email"
              label={t('email')}
              defaultValue={user?.email}
              required
            />
            <Field name="phone" type="tel" label={t('phone')} required />
          </div>
          <Field name="address" label={t('address')} required />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <Field name="city" label={t('city')} required />
            <Field name="postalCode" label={t('postalCode')} required />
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
                <dt>{t('subtotal')}</dt>
                <dd className="tabular-nums">{formatPrice(subtotal, locale)}</dd>
              </div>
              <div className="border-border text-heading-sm flex items-center justify-between border-t pt-4">
                <dt className="font-display text-fg-strong">{t('total')}</dt>
                <dd className="font-display text-fg-strong tabular-nums">
                  {formatPrice(subtotal, locale)}
                </dd>
              </div>
            </dl>

            {state.error ? <p className="caption text-accent mt-4">{state.error}</p> : null}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="mt-8 w-full"
              disabled={pending}
            >
              {t('placeOrder')}
            </Button>
          </div>
        </aside>
      </form>
    </Container>
  )
}
