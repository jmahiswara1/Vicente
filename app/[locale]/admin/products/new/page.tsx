import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { ProductForm } from '@/components/admin/product-form'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AdminProductNewPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')

  return (
    <section>
      <p className="label text-muted">{t('newProduct')}</p>
      <h2 className="font-display text-fg-strong text-heading-xl mt-3 leading-tight">
        {t('newProduct')}
      </h2>
      <div className="mt-10 max-w-2xl">
        <ProductForm />
      </div>
    </section>
  )
}
