import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AdminOrdersPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')
  const tAccount = await getTranslations('account')

  return (
    <section>
      <p className="label text-muted">{t('orders')}</p>
      <p className="text-muted text-body-lg mt-12">{tAccount('noOrders')}</p>
    </section>
  )
}
