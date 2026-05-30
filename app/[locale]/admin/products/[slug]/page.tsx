import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { readProductBySlug } from '@/lib/products'
import { ProductForm } from '@/components/admin/product-form'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export default async function AdminProductEditPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const product = await readProductBySlug(slug)
  if (!product) notFound()

  const t = await getTranslations('admin')

  return (
    <section>
      <p className="label text-muted">{t('editProduct')}</p>
      <h2 className="font-display text-fg-strong text-heading-xl mt-3 leading-tight">
        {product.name[locale]}
      </h2>
      <div className="mt-10 max-w-2xl">
        <ProductForm product={product} />
      </div>
    </section>
  )
}
