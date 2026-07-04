import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { ProductGallery } from '@/components/product/gallery'
import { AddToCartForm } from '@/components/product/add-to-cart-form'
import { ProductCard } from '@/components/product/card'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { readAllProducts, readProductBySlug } from '@/lib/products'
import { formatPrice } from '@/lib/format'

type Props = {
  params: Promise<{ locale: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) return {}
  const product = await readProductBySlug(slug)
  if (!product) return {}
  return {
    title: product.name[locale],
    description: product.description[locale],
  }
}

export default async function ProductDetailPage({ params }: Props) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const product = await readProductBySlug(slug)
  if (!product) notFound()

  const t = await getTranslations('product')
  const all = await readAllProducts()
  const related = all
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 3)

  return (
    <article className="py-section-md">
      <Container>
        <Link
          href={ROUTES.collection}
          className="label text-muted hover:text-fg-strong transition-colors"
        >
          {t('back')}
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery images={product.images} alt={product.name[locale]} />
          </div>

          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <p className="label text-muted">{product.category}</p>
            <h1 className="font-display text-fg-strong text-display-lg mt-4 leading-[1.1]">
              {product.name[locale]}
            </h1>
            <p className="text-fg-strong text-body-lg mt-6 tabular-nums">
              {formatPrice(product.price, locale)}
            </p>
            <p className="text-muted text-body-sm mt-2">{t('freeShipping')}</p>

            <div className="border-border my-10 border-t" />

            <AddToCartForm product={product} locale={locale} />

            <div className="border-border mt-12 space-y-8 border-t pt-10">
              <div>
                <p className="label text-muted">{t('description')}</p>
                <p className="text-fg text-body-md prose-measure mt-3">
                  {product.description[locale]}
                </p>
              </div>
              {product.materials ? (
                <div>
                  <p className="label text-muted">{t('details')}</p>
                  <p className="text-fg text-body-md prose-measure mt-3">
                    {product.materials[locale]}
                  </p>
                </div>
              ) : null}
              {product.care ? (
                <div>
                  <p className="label text-muted">{t('care')}</p>
                  <p className="text-fg text-body-md prose-measure mt-3">{product.care[locale]}</p>
                </div>
              ) : null}
              {product.shipping ? (
                <div>
                  <p className="label text-muted">{t('shipping')}</p>
                  <p className="text-fg text-body-md prose-measure mt-3">
                    {product.shipping[locale]}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-section-lg border-border border-t pt-20">
            <h2 className="font-display text-fg-strong text-heading-xl">{t('related')}</h2>
            <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} locale={locale} />
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  )
}
