'use client'

import { useTranslations, useLocale } from 'next-intl'
import { useSyncExternalStore } from 'react'
import { ORDERS_STORAGE_KEY } from '@/lib/constants'
import { formatPrice, formatDate } from '@/lib/format'
import type { Order } from '@/types'
import type { Locale } from '@/lib/i18n/config'

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

function getOrdersSnapshot(): string {
  if (typeof window === 'undefined') return '[]'
  return window.localStorage.getItem(ORDERS_STORAGE_KEY) ?? '[]'
}

function getServerSnapshot(): string {
  return ''
}

function parseOrders(raw: string): Order[] | null {
  if (raw === '') return null
  try {
    return JSON.parse(raw) as Order[]
  } catch {
    return []
  }
}

export function OrdersList() {
  const t = useTranslations('account')
  const locale = useLocale() as Locale
  const raw = useSyncExternalStore(subscribeStorage, getOrdersSnapshot, getServerSnapshot)
  const orders = parseOrders(raw)

  if (orders === null) {
    return <p className="text-muted">…</p>
  }

  if (orders.length === 0) {
    return <p className="text-muted text-body-lg">{t('noOrders')}</p>
  }

  return (
    <ul className="border-border divide-border divide-y border-y">
      {orders.map((order) => (
        <li key={order.id} className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-4">
            <p className="text-fg-strong text-body-md">{order.id}</p>
            <p className="caption text-muted mt-1">{formatDate(order.createdAt, locale)}</p>
          </div>
          <div className="sm:col-span-4">
            <p className="caption text-muted">{t('orderStatus')}</p>
            <p className="label text-fg-strong mt-1">{order.status}</p>
          </div>
          <div className="sm:col-span-4 sm:text-right">
            <p className="caption text-muted">{t('orderTotal')}</p>
            <p className="text-fg-strong text-body-md tabular-nums">
              {formatPrice(order.total, locale)}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}
