import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { isLocale } from '@/lib/i18n/config'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { readAllProducts } from '@/lib/products'
import { ProductsTable } from '@/components/admin/products-table'

type Props = {
  params: Promise<{ locale: string }>
}

export default async function AdminProductsPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('admin')
  const products = await readAllProducts()

  return (
    <section>
      <header className="mb-8 flex items-end justify-between gap-6">
        <p className="label text-muted">{t('products')}</p>
        <Link
          href={ROUTES.adminProductNew}
          className="bg-fg-strong text-bg label hover:bg-fg px-6 py-3 transition-colors"
        >
          {t('newProduct')}
        </Link>
      </header>

      <ProductsTable products={products} />
    </section>
  )
}
