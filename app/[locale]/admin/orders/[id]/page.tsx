import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { readOrderById } from '@/lib/db/orders.repo'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { formatPrice, formatDate } from '@/lib/format'
import { updateOrderStatusAction } from '@/lib/actions/orders'
import { OrderStatusSelect } from '@/components/admin/order-status-select'
import type { Locale } from '@/lib/i18n/config'

type Props = {
  params: Promise<{ locale: string; id: string }>
}

export default async function AdminOrderDetailPage({ params }: Props) {
  const { locale, id } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const order = await readOrderById(id)
  if (!order) notFound()

  const t = await getTranslations('admin')
  const tCheckout = await getTranslations('checkout')

  return (
    <section>
      <Link
        href={ROUTES.adminOrders}
        className="label text-muted hover:text-fg-strong transition-colors"
      >
        {t('orders')}
      </Link>

      <div className="mt-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-fg-strong text-body-md">{order.id}</p>
            <p className="caption text-muted mt-1">
              {formatDate(order.createdAt, locale as Locale)}
            </p>
            <p className="text-muted text-body-sm mt-2">
              {order.shipping.fullName} · {order.shipping.email}
            </p>
          </div>

          <form action={updateOrderStatusAction} className="flex items-center gap-3">
            <input type="hidden" name="orderId" value={order.id} />
            <input type="hidden" name="locale" value={locale} />
            <OrderStatusSelect current={order.status} />
            <button
              type="submit"
              className="label text-fg-strong border-border hover:border-fg-strong border px-4 py-2 transition-colors"
            >
              {t('form.save')}
            </button>
          </form>
        </div>

        <div className="border-border mt-8 border-t pt-8">
          <p className="label text-muted">{tCheckout('shippingDetails')}</p>
          <div className="text-body-md mt-3 space-y-1">
            <p className="text-fg-strong">{order.shipping.fullName}</p>
            <p className="text-muted">{order.shipping.email}</p>
            <p className="text-muted">{order.shipping.phone}</p>
            <p className="text-muted">{order.shipping.address}</p>
            <p className="text-muted">
              {order.shipping.city}, {order.shipping.postalCode}
            </p>
            {order.shipping.notes ? <p className="text-muted">{order.shipping.notes}</p> : null}
          </div>
        </div>

        <div className="border-border mt-8 border-t pt-8">
          <p className="label text-muted">{tCheckout('summary')}</p>
          <ul className="border-border divide-border mt-4 divide-y border-y">
            {order.items.map((item) => (
              <li
                key={`${item.slug}-${item.size}`}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-fg-strong text-body-sm">{item.snapshot.name[locale]}</p>
                  <p className="caption text-muted mt-1">
                    {item.size} · {item.qty}
                  </p>
                </div>
                <p className="text-body-sm tabular-nums">
                  {formatPrice(item.snapshot.price * item.qty, locale as Locale)}
                </p>
              </li>
            ))}
          </ul>
          <div className="border-border mt-4 flex items-center justify-between border-t pt-4">
            <p className="font-display text-fg-strong text-heading-sm">{tCheckout('total')}</p>
            <p className="font-display text-fg-strong text-heading-sm tabular-nums">
              {formatPrice(order.total, locale as Locale)}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
