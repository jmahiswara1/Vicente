'use client'

import { useTranslations, useLocale } from 'next-intl'
import { deleteProductAction } from '@/lib/actions/products'
import type { Product } from '@/types'
import { formatPrice } from '@/lib/format'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import type { Locale } from '@/lib/i18n/config'

type Props = {
  products: Product[]
}

export function ProductsTable({ products }: Props) {
  const t = useTranslations('admin.form')
  const locale = useLocale() as Locale

  function confirmAndSubmit(event: React.FormEvent<HTMLFormElement>) {
    if (!window.confirm(t('confirmDelete'))) {
      event.preventDefault()
    }
  }

  return (
    <ul className="border-border divide-border divide-y border-y">
      {products.map((p) => (
        <li key={p.slug} className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-5">
            <p className="text-fg-strong text-body-md">{p.name[locale]}</p>
            <p className="caption text-muted mt-1">{p.slug}</p>
          </div>
          <p className="caption text-muted sm:col-span-2">{p.category}</p>
          <p className="text-fg-strong text-body-sm tabular-nums sm:col-span-2 sm:text-right">
            {formatPrice(p.price, locale)}
          </p>
          <div className="flex items-center gap-6 sm:col-span-3 sm:justify-end">
            <Link
              href={ROUTES.adminProductEdit(p.slug)}
              className="label text-fg-strong transition-opacity hover:opacity-70"
            >
              edit
            </Link>
            <form action={deleteProductAction} onSubmit={confirmAndSubmit}>
              <input type="hidden" name="locale" value={locale} />
              <input type="hidden" name="slug" value={p.slug} />
              <button
                type="submit"
                className="label text-muted hover:text-accent transition-colors"
              >
                {t('delete')}
              </button>
            </form>
          </div>
        </li>
      ))}
    </ul>
  )
}
