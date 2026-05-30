import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { readAllProducts } from '@/lib/products'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AdminDashboardPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')
  const products = await readAllProducts()
  const featuredCount = products.filter((p) => p.featured).length

  const stats: Array<{ label: string; value: string }> = [
    { label: t('stats.totalProducts'), value: products.length.toString() },
    { label: t('dashboard'), value: featuredCount.toString() },
  ]

  return (
    <section>
      <p className="label text-muted">{t('dashboard')}</p>
      <dl className="border-border divide-border mt-6 grid grid-cols-1 divide-y border-y sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        {stats.map((stat) => (
          <div key={stat.label} className="px-2 py-8 first:pl-0 sm:px-8">
            <dt className="caption text-muted">{stat.label}</dt>
            <dd className="font-display text-fg-strong text-display-lg mt-3 leading-none tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
