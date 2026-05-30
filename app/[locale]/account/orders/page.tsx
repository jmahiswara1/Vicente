import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { OrdersList } from '@/components/account/orders-list'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AccountOrdersPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('account')

  return (
    <section>
      <p className="label text-muted">{t('orders')}</p>
      <div className="mt-6">
        <OrdersList />
      </div>
    </section>
  )
}
