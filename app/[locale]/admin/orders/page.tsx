import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { readAllOrders } from '@/lib/db/orders.repo'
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

export default async function AdminOrdersPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')
  const tAccount = await getTranslations('account')
  const orders = await readAllOrders()

  return (
    <section>
      <p className="label text-muted">{t('orders')}</p>
      <div className="mt-6">
        {orders.length === 0 ? (
          <p className="text-muted text-body-lg mt-12">{tAccount('noOrders')}</p>
        ) : (
          <ul className="border-border divide-border divide-y border-y">
            {orders.map((order) => (
              <li
                key={order.id}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-center"
              >
                <div className="sm:col-span-3">
                  <Link
                    href={ROUTES.adminOrderDetail(order.id)}
                    className="text-fg-strong text-body-md hover:underline"
                  >
                    {order.id}
                  </Link>
                  <p className="caption text-muted mt-1">
                    {formatDate(order.createdAt, locale as Locale)}
                  </p>
                </div>
                <p className="text-muted text-body-sm sm:col-span-3">{order.shipping.fullName}</p>
                <div className="sm:col-span-3">
                  <p className="label text-fg-strong">{tAccount(STATUS_KEYS[order.status])}</p>
                </div>
                <p className="text-fg-strong text-body-sm tabular-nums sm:col-span-3 sm:text-right">
                  {formatPrice(order.total, locale as Locale)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
