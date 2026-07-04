import { setRequestLocale, getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { isLocale } from '@/lib/i18n/config'
import { Container } from '@/components/ui/container'
import { SectionLabel } from '@/components/editorial/section-label'
import { Hero } from '@/components/editorial/hero'
import { LookbookStrip } from '@/components/editorial/lookbook-strip'
import { MaterialsSection } from '@/components/editorial/materials-section'
import { PullQuote } from '@/components/editorial/pull-quote'
import { ProductCard } from '@/components/product/card'
import { Link } from '@/lib/i18n/navigation'
import { ROUTES } from '@/lib/routes'
import { readAllProducts } from '@/lib/products'

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const t = await getTranslations({ locale, namespace: 'home' })
  return {
    title: t('heroTitle'),
    description: t('heroBody'),
  }
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)

  const t = await getTranslations('home')
  const products = await readAllProducts()
  const featured = products.filter((p) => p.featured).slice(0, 3)

  return (
    <>
      <div className="-mt-16">
        <Hero />
      </div>

      <section className="py-section-lg border-border border-b">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4 lg:col-start-2">
            <SectionLabel>{t('introTitle')}</SectionLabel>
          </div>
          <div className="lg:col-span-6">
            <h2 className="font-display text-fg-strong text-display-lg lg:text-display-xl leading-tight">
              {t('introTitle')}
            </h2>
            <p className="text-muted prose-measure text-body-lg mt-8">{t('introBody')}</p>
          </div>
        </Container>
      </section>

      <LookbookStrip />

      <section className="py-section-lg">
        <Container>
          <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionLabel>{t('featuredLabel')}</SectionLabel>
            <Link
              href={ROUTES.collection}
              className="label text-fg-strong border-fg-strong self-start border-b pb-1 transition-opacity hover:opacity-70"
            >
              {t('featuredCta')}
            </Link>
          </div>

          {featured.length > 0 ? (
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-24">
              {featured[0] ? (
                <div className="lg:col-span-7">
                  <ProductCard
                    product={featured[0]}
                    locale={locale}
                    imageAspect="tall"
                    priority
                    sizes="(min-width: 1024px) 58vw, 100vw"
                  />
                </div>
              ) : null}

              {featured[1] ? (
                <div className="lg:col-span-5 lg:pt-32">
                  <ProductCard
                    product={featured[1]}
                    locale={locale}
                    imageAspect="portrait"
                    sizes="(min-width: 1024px) 42vw, 100vw"
                  />
                </div>
              ) : null}

              {featured[2] ? (
                <div className="lg:col-span-6 lg:col-start-4">
                  <ProductCard
                    product={featured[2]}
                    locale={locale}
                    imageAspect="square"
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                </div>
              ) : null}
            </div>
          ) : null}
        </Container>
      </section>

      <MaterialsSection />

      <PullQuote />
    </>
  )
}
