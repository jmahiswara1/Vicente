import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { SectionLabel } from '@/components/editorial/section-label'
import { ProductGrid } from '@/components/product/grid'
import { CategoryFilter } from '@/components/product/category-filter'
import { readAllProducts } from '@/lib/products'
import { PRODUCT_CATEGORIES, type ProductCategory } from '@/lib/constants'

type Props = {
  params: Promise<{ locale: string }>
  searchParams: Promise<{ category?: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'collection' })
  return {
    title: t('title'),
    description: t('subtitle'),
  }
}

function isCategory(value: string | undefined): value is ProductCategory {
  return Boolean(value) && (PRODUCT_CATEGORIES as readonly string[]).includes(value as string)
}

export default async function CollectionPage({ params, searchParams }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const { category } = await searchParams
  const t = await getTranslations('collection')

  const all = await readAllProducts()
  const products = isCategory(category) ? all.filter((p) => p.category === category) : all

  return (
    <section className="py-section-md">
      <Container>
        <header className="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionLabel>{t('subtitle')}</SectionLabel>
            <h1 className="font-display text-fg-strong text-display-xl mt-4 leading-[1.05]">
              {t('title')}
            </h1>
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <CategoryFilter />
          </div>
        </header>

        {products.length === 0 ? (
          <p className="text-muted text-body-lg py-32 text-center">{t('empty')}</p>
        ) : (
          <ProductGrid products={products} locale={locale} />
        )}
      </Container>
    </section>
  )
}
