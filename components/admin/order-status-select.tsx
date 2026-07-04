'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'

const STATUSES = ['placed', 'processing', 'shipped', 'delivered'] as const

type Props = {
  current: string
}

export function OrderStatusSelect({ current }: Props) {
  const t = useTranslations('account')
  const [value, setValue] = useState(current)

  const LABELS: Record<string, string> = {
    placed: t('statusPlaced'),
    processing: t('statusProcessing'),
    shipped: t('statusShipped'),
    delivered: t('statusDelivered'),
  }

  return (
    <select
      name="status"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className="border-border focus:border-fg-strong text-body-md border-b bg-transparent py-2 transition-colors outline-none"
    >
      {STATUSES.map((s) => (
        <option key={s} value={s}>
          {LABELS[s] ?? s}
        </option>
      ))}
    </select>
  )
}
