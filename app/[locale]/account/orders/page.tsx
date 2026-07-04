import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { getSession } from '@/lib/auth'
import { readOrdersByEmail } from '@/lib/db/orders.repo'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { formatPrice, formatDate } from '@/lib/format'
import type { Locale } from '@/lib/i18n/config'
import type { Order } from '@/types'

type Props = {
  params: Promise<{ locale: string }>
}

const STATUS_KEYS: Record<Order['status'], string> = {
  placed: 'statusPlaced',
  processing: 'statusProcessing',
  shipped: 'statusShipped',
  delivered: 'statusDelivered',
}

export default async function AccountOrdersPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const session = await getSession()
  if (!session) return null

  const t = await getTranslations('account')
  const orders = await readOrdersByEmail(session.user.email)

  return (
    <section>
      <p className="label text-muted">{t('orders')}</p>
      <div className="mt-6">
        {orders.length === 0 ? (
          <p className="text-muted text-body-lg">{t('noOrders')}</p>
        ) : (
          <ul className="border-border divide-border divide-y border-y">
            {orders.map((order) => (
              <li
                key={order.id}
                className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-4">
                  <Link
                    href={ROUTES.accountOrderDetail(order.id)}
                    className="text-fg-strong text-body-md hover:underline"
                  >
                    {order.id}
                  </Link>
                  <p className="caption text-muted mt-1">
                    {formatDate(order.createdAt, locale as Locale)}
                  </p>
                </div>
                <div className="sm:col-span-4">
                  <p className="caption text-muted">{t('orderStatus')}</p>
                  <p className="label text-fg-strong mt-1">{t(STATUS_KEYS[order.status])}</p>
                </div>
                <div className="sm:col-span-4 sm:text-right">
                  <p className="caption text-muted">{t('orderTotal')}</p>
                  <p className="text-fg-strong text-body-md tabular-nums">
                    {formatPrice(order.total, locale as Locale)}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
